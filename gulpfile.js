var gulp = require("gulp");
//var browserSync = require('browser-sync');
var webpackConfig = require("./webpack.config.js");
var webpack = require('webpack');
var gulpWebpack = require('gulp-webpack');
var elasticlunr = require('elasticlunr');
var glob = require('glob');
var fs = require('fs');
var configRegex = /\[(.*)\]/;
var shelljs = require('shelljs');
var runSequence = require('gulp4-run-sequence');

function extend(copied, first, second, deep) {
    var result = copied || {};
    var length = arguments.length;
    if (deep) {
        length = length - 1;
    }
    var _loop_1 = function (i) {
        if (!arguments_1[i]) {
            return 'continue';
        }
        var obj1 = arguments_1[i];
        Object.keys(obj1).forEach(function (key) {
            var src = result[key];
            var copy = obj1[key];
            var clone;
            if (deep && isObject(copy)) {
                clone = isObject(src) ? src : {};
                result[key] = extend({}, clone, copy, true);
            }
            else {
                result[key] = copy;
            }
        });
    };
    var arguments_1 = arguments;
    for (var i = 1; i < length; i++) {
        _loop_1(i);
    }
    return result;
}
function isObject(obj) {
    var objCon = {};
    return (!isNullOrUndefined(obj) && obj.constructor === objCon.constructor);
}

 function isNullOrUndefined(value) {
    return value === undefined || value === null;
}

gulp.task('scripts', gulp.series(function (done) {
    var ts = require('gulp-typescript');
    var tsProject = ts.createProject('tsconfig.json', { typescript: require('typescript'), resolveJsonModule: true });

    var tsResult = gulp.src(['./src/**/*.ts', './src/**/*.tsx', '!./src/**/*.d.ts'], { base: '.' })
        .pipe(tsProject());
    // Type errors are printed but must not stop the build (JS is still emitted).
    tsResult.on('error', function () {});
    tsResult.js.pipe(gulp.dest('./'))
        .on('end', function () {
            done();
        });
}));
// Copies the shared sample browser files (common code, themes, manifest) from build-assets.
gulp.task('copy-assets', function () {
    return gulp.src('./build-assets/**/*', { base: './build-assets', encoding: false })
        .pipe(gulp.dest('.'));
});
gulp.task('create-locale', gulp.series(function (done) {
    var localeJson = glob.sync('./src/**/locale.json', { silent: true });
    if(localeJson.length) {
       // baseUtil;
    var obj = {};
    for (var i = 0; i < localeJson.length; i++) {
        var compentLocale = JSON.parse(fs.readFileSync(localeJson[i]));
        obj = extend({},obj,compentLocale,true);
    }
    fs.writeFileSync('./src/common/locale-string.ts', 'export let Locale: Object='+JSON.stringify(obj)+';');
} else {
    fs.writeFileSync('./src/common/locale-string.ts', 'export let Locale: Object={};');
}
done();
}));

gulp.task('serve', gulp.series(function () {
    shelljs.exec('node --max-old-space-size=8192 node_modules/gulp/bin/gulp serve-max', { silent: false });
}));

/**
 * Compile styles
 */
gulp.task('styles', gulp.series(function () {
    var sass = require('gulp-sass')(require('sass'));
    return gulp.src(['./**/*.scss', '!./node_modules/**/*.scss'], { base: './' })
        .pipe(sass({
            outputStyle: 'expanded',
            includePaths: './node_modules/@syncfusion/'
        }))
        .pipe(gulp.dest('.'));
}));

gulp.task('generate-router', gulp.series(function (done) {
    var imports = '';
    var compRoutes = '';
    var allconfig = '';
    var categories = '{';
    var files = glob.sync('./src/**/config.tsx');
    elasticlunr.clearStopWords();
    var instance = elasticlunr(function () {
        this.addField('component');
        this.addField('name');
        this.setRef('uid');
    });
    var uid = 0;
    for (var file of files) {
        var routeconfig = '';
        var localimports = '';
        var routes = ''
        var path = file.slice(0, file.lastIndexOf('/'));
        var compName = path.slice(path.lastIndexOf('/') + 1);
        var componentName = compName.replace(/-/g, '');
        var curfile = JSON.stringify(fs.readFileSync(file, 'utf8'));
        var trimmedFile = curfile.replace(/\\n|\\r/g, '');
        routeconfig = trimmedFile.match(configRegex)[1];
        routeconfig = "{\"value\":[" + routeconfig + "]}";
        routeconfig = routeconfig.replace(/'/g, '"');
        var configCollection = JSON.parse(routeconfig).value;
        var category = {};
        for (var configs of configCollection) {
            var isExists = fs.existsSync(path + "/" + configs.path.split('/')[1] + '-functional.tsx');
            // Based on the gulp arguments demo samples run with functional or class snippet.
            // `gulp serve` - Loads the functional component samples preview for React. If demo having functional component samples then SB run with functional snippet otherwise run with class snippet.
            // `gulp serve --class` - Loads the class component samples preview for React.
            if (process.argv[3] == '--class' || !isExists) {
                localimports += 'import { ' + configs.component + ' } from \'./' + configs.path.split('/')[1] + '\';\n';
            } else if (isExists) {
                localimports += 'import ' + configs.component + ' from \'./' + configs.path.split('/')[1] + '-functional' + '\';\n';
            }
            routes += '         <Route  path=\'/:theme/' + configs.path + '\' Component={ ' + configs.component + ' }/>\n';
            category[configs.path.split('/')[1]] = { 'name': configs.name, 'category': configs.category };
            var curSearchObject = {name:configs.name,uid:uid,path:configs.path};
            curSearchObject.component =  configs.path.split('/')[0].replace(/-/g,'');
            var url = configs.path.split('/')[1];
            instance.addDoc(curSearchObject);
            uid++;
        }
        category['defaultSample'] = configCollection[0].path;
        var routeContent = fs.readFileSync('./src/common/templates/route-template', 'utf8');
        routeContent = routeContent.replace(/{{routerimports}}/, localimports);
        routeContent = routeContent.replace(/{{component}}/g,componentName);
        routeContent = routeContent.replace(/{{routes}}/, routes);
        routeContent = routeContent.replace(/{{category}}/,JSON.stringify(category));
        imports += 'import { '+componentName+'Routes } from \'../'+ path.split('/')[2] + '/' + componentName+'-routes\';\n';
        categories += '"' + compName + '": ' + JSON.stringify(category) + ',\n';
        compRoutes += '        {' +componentName+'Routes}\n';
        fs.writeFileSync(path+'/'+componentName+'-routes.tsx', routeContent);
    }
    categories = categories.slice(0, -2) + '\n}';
    var allroutes = fs.readFileSync('./src/common/templates/route-all-template', 'utf8');
    allroutes = allroutes.replace(/{{imports}}/,imports);
    allroutes = allroutes.replace(/{{routerCollection}}/,compRoutes);
    allroutes = allroutes.replace(/{{category}}/, categories);
    fs.writeFileSync('./src/common/all-routes.tsx',allroutes);
    fs.writeFileSync('./src/common/search-index.json', JSON.stringify(instance.toJSON()));
    done();
}));
gulp.task('build', gulp.series(function (done) {
    // var sValue = shelljs.exec('node --max-old-space-size=4096 ./node_modules/gulp/bin/gulp.js react-build', { silent: true });
    if( shelljs.exec('node --max-old-space-size=4096 ./node_modules/gulp/bin/gulp.js react-build').code !==0){
      process.exit(1);   
    }
    done();
}));

var pkgJson = require('./package.json');
var path = require('path');
var SB_STUB_BASE = "import * as React from 'react';\n{{ripple}}\n" +
    "export class SampleBase extends React.PureComponent {\n    rendereComplete() {\n        /**custom render complete function */\n    }\n" +
    "    componentDidMount() {\n        setTimeout(() => {\n            this.rendereComplete();\n        });\n    }\n}\n";

/** Lists the samples declared in every src/<category>/config.tsx (in config order). */
function getConfigSamples() {
    var ts = require('typescript');
    var list = [];
    glob.sync('./src/*/config.tsx').forEach(function (file) {
        var out = ts.transpileModule(fs.readFileSync(file, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.React } }).outputText;
        var exp = {};
        new Function('exports', 'require', out)(exp, require);
        Object.keys(exp).forEach(function (key) {
            if (Array.isArray(exp[key])) {
                exp[key].forEach(function (sample) {
                    var parts = sample.path.split('/');
                    list.push({ category: parts[0], name: parts[1], title: sample.name, config: sample });
                });
            }
        });
    });
    return list;
}

function countMatches(text, regex) {
    return (text.match(regex) || []).length;
}

/** Finds the <div> whose opening line matches idRegex and returns the line range of the whole element. */
function findDivRange(lines, idRegex) {
    for (var i = 0; i < lines.length; i++) {
        if (idRegex.test(lines[i]) && /<div\b/.test(lines[i])) {
            var depth = 0;
            for (var j = i; j < lines.length; j++) {
                depth += countMatches(lines[j], /<div\b/g) - countMatches(lines[j], /<\/div>/g);
                if (depth <= 0) {
                    return { start: i, end: j };
                }
            }
        }
    }
    return null;
}

function removeDiv(code, idRegex) {
    var lines = code.split('\n');
    var range = findDivRange(lines, idRegex);
    while (range) {
        lines.splice(range.start, range.end - range.start + 1);
        range = findDivRange(lines, idRegex);
    }
    return lines.join('\n');
}

function extractDivContent(code, idRegex) {
    var lines = code.split('\n');
    var range = findDivRange(lines, idRegex);
    if (!range || range.end - range.start < 2) {
        return '';
    }
    return lines.slice(range.start + 1, range.end).join('\n').replace(/className=/g, 'class=').trim();
}

var ACTION_DESC_REGEX = /\bid=["']action-description["']/;
var DESC_REGEX = /\bid=["']description["']/;

// Generates the .jsx source view and the -stack.json (StackBlitz) files for each sample.
gulp.task('source-files', gulp.series(function (done) {
    var ts = require('typescript');
    var files = glob.sync('./src/**/*.tsx', { ignore: ['./src/common/**', './src/**/*-routes.tsx', './src/**/config.tsx'] });
    var sfVersion = pkgJson.dependencies['@syncfusion/ej2-base'];
    var stackHtml = fs.readFileSync('./build-assets/src/common/plnk-template/indexJs.html', 'utf8')
        .replace(/{{:CDN_LINK}}/g, 'https://cdn.syncfusion.com/ej2/' + sfVersion + '/');
    var transpile = function (code, jsx) {
        return ts.transpileModule(code, { compilerOptions: { jsx: jsx, target: ts.ScriptTarget.ESNext, module: ts.ModuleKind.ESNext } }).outputText;
    };
    files.forEach(function (file) {
        var base = file.slice(0, -4);
        var dir = file.slice(0, file.lastIndexOf('/') + 1);
        var code = fs.readFileSync(file, 'utf8');
        fs.writeFileSync(base + '.jsx', transpile(code, ts.JsxEmit.Preserve));
        var jsx = transpile(code, ts.JsxEmit.Preserve);
        var css = '';
        var cssMatch = code.match(/import\s+['"]\.\/([^'"]+\.css)['"]/);
        if (cssMatch && fs.existsSync(dir + cssMatch[1])) {
            css = fs.readFileSync(dir + cssMatch[1], 'utf8');
        }
        var nameMatch = jsx.match(/export default (?:class |function )?(\w+)/) || jsx.match(/export (?:class|function) (\w+)/);
        var name = nameMatch && nameMatch[1];
        var body = jsx.replace(/import\s+\*\s+as\s+ReactDOM\s+from\s+['"]react-dom['"];?\r?\n?/, '')
            .replace(/import\s+['"]\.\/[^'"]+\.css['"];?/, "import './index.css';");
        // Sample browser only helpers are not part of the standalone sample.
        body = body.replace(/(?:React\.)?useEffect\(\s*\(\)\s*=>\s*\{\s*updateSampleSection\(\);?\s*\}\s*,\s*\[\s*\]\s*\);?[ \t]*\r?\n?/g, '')
            .replace(/^[ \t]*updateSampleSection\(\);?[ \t]*\r?\n/gm, '');
        body = removeDiv(removeDiv(body, ACTION_DESC_REGEX), DESC_REGEX);
        body = body.replace(/(['"`])src\/pdfviewer\/images/g, '$1https://ej2.syncfusion.com/react/demos/src/pdfviewer/images');
        var files$ = { 'index.css': css, 'index.html': stackHtml };
        // Shared helper import -> local sample-base.js (only the names the sample still uses).
        var sbImport = /import\s*\{([^}]*)\}\s*from\s*['"]\.\.\/common\/sample-base['"];?[ \t]*\r?\n?/;
        var sbMatch = body.match(sbImport);
        var sbExtra = '';
        if (sbMatch) {
            var rest = body.replace(sbImport, '');
            var used = sbMatch[1].split(',').map(function (n) { return n.trim(); }).filter(function (n) {
                return n && new RegExp('\\b' + n + '\\b').test(rest);
            });
            body = used.length ? body.replace(sbImport, "import { " + used.join(', ') + " } from './sample-base';\n") : rest;
            if (used.length) {
                used.filter(function (n) { return n !== 'SampleBase'; }).forEach(function (n) {
                    sbExtra += 'export function ' + n + '() {}\n';
                });
                files$['sample-base.js'] = (used.indexOf('SampleBase') !== -1 ? SB_STUB_BASE : "import * as React from 'react';\n{{ripple}}\n") + sbExtra;
            }
        }
        // Local helper modules (for example ./data) are shipped as plain JS files.
        var localImport = /from\s+['"]\.\/([\w-]+)['"]/g;
        var m;
        while ((m = localImport.exec(body)) !== null) {
            if (m[1] === 'sample-base') { continue; }
            ['.ts', '.tsx'].some(function (ext) {
                if (fs.existsSync(dir + m[1] + ext)) {
                    files$[m[1] + '.js'] = transpile(fs.readFileSync(dir + m[1] + ext, 'utf8'), ts.JsxEmit.Preserve);
                    return true;
                }
                return false;
            });
        }
        // Dependencies are derived from the packages the sample imports.
        var deps = { '@syncfusion/ej2-base': '*', '@syncfusion/ej2-react-base': '*' };
        var depRegex = /from\s+['"](@syncfusion\/[^'"]+)['"]/g;
        var d;
        while ((d = depRegex.exec(body)) !== null) {
            if (d[1] === '@syncfusion/ej2' || d[1].indexOf('@syncfusion/ej2/') === 0) {
                deps['@syncfusion/ej2'] = '*';
            } else {
                deps[d[1]] = '*';
                deps[d[1].replace('ej2-react-', 'ej2-')] = '*';
            }
        }
        files$['index.js'] = "import { createRoot } from 'react-dom/client';\n" + body +
            "\nconst root = createRoot(document.getElementById('sample'));\nroot.render(<" + name + " />);";
        files$.dependencies = JSON.stringify(deps);
        fs.writeFileSync(base + '-stack.json', JSON.stringify(files$));
    });
    done();
}));

/**
 * "Open in New Window": generates a standalone page (pdfviewer/<sample>/index.html) and an entry file for every sample.
 * The entries are bundled by the `new-window-bundle` task into pdfviewer/<sample>/app/index.min.js + pdfviewer.min.js.
 */
gulp.task('new-window-pages', gulp.series(function (done) {
    var ts = require('typescript');
    var template = fs.readFileSync('./build-assets/src/common/plnk-template/index.html', 'utf8')
        .replace(/[ \t]*<script src="https:\/\/cdnjs\.cloudflare\.com\/ajax\/libs\/systemjs[^>]*><\/script>\r?\n?/, '')
        .replace(/[ \t]*<link href="index\.css" rel="stylesheet" \/>\r?\n?/, '')
        .replace(/{{:CDN_LINK}}/g, '../../styles/');
    var base = fs.readFileSync('./build-assets/src/common/plnk-template/sample-base.tsx', 'utf8') +
        '\nexport function updateAISampleSection(): void {}\n';
    shelljs.mkdir('-p', './samples');
    fs.writeFileSync('./samples/sample-base.js', ts.transpileModule(base, { compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.React, target: ts.ScriptTarget.ES5 } }).outputText);
    var samples = getConfigSamples().filter(function (s) {
        return fs.existsSync('./src/' + s.category + '/' + s.name + '.tsx');
    });
    samples.forEach(function (sample, index) {
        var cat = sample.category;
        var tsx = fs.readFileSync('./src/' + cat + '/' + sample.name + '.tsx', 'utf8');
        var prev = samples[index - 1];
        var next = samples[index + 1];
        var ft = cat === 'pdfviewer' ? 'pdf-viewer' : cat;
        var title = sample.title.trim();
        var desc = extractDivContent(tsx, DESC_REGEX) || (sample.config.description || '');
        var html = template
            .replace(/{{:title}}/g, 'React PDF Viewer ' + title + ' Example - Syncfusion Demos')
            .replace(/{{:meta}}/g, 'This example demonstrates the ' + title + ' in React PDF Viewer Component. Explore here for more details.')
            .replace(/{{:canonical}}/g, cat + '/' + sample.name + '/')
            .replace(/{{:header2-ft}}/g, ft)
            .replace(/{{:header2}}/g, ft)
            .replace(/{{:crumb-hash}}/g, '')
            .replace(/{{:header}}/g, cat.charAt(0).toUpperCase() + cat.slice(1))
            .replace(/{{:header1}}/g, function () { return title; })
            .replace(/{{:anchor-prev}}/g, prev ? 'href="../' + prev.name + '/"' : '')
            .replace(/{{:disabled-prev}}/g, prev ? '' : 'e-disabled')
            .replace(/{{:anchor-next}}/g, next ? 'href="../' + next.name + '/"' : '')
            .replace(/{{:disabled-next}}/g, next ? '' : 'e-disabled')
            .replace(/{{:action-description}}/g, function () { return extractDivContent(tsx, ACTION_DESC_REGEX) || (sample.config.description || ''); })
            .replace(/{{:description}}/g, function () { return desc; })
            .replace(/{{:repoScript}}/g, cat + '.min.js');
        var pageDir = './' + cat + '/' + sample.name + '/';
        shelljs.mkdir('-p', pageDir);
        fs.writeFileSync(pageDir + 'index.html', html);
        var entryDir = './samples/' + cat + '/' + sample.name + '/app/';
        shelljs.mkdir('-p', entryDir);
        fs.writeFileSync(entryDir + 'index.js',
            "var React = require('react');\nvar client = require('react-dom/client');\n" +
            "var mod = require('../../../../src/" + cat + '/' + sample.name + ".js');\n" +
            "var Sample = mod.default || mod[Object.keys(mod).filter(function (k) { return typeof mod[k] === 'function'; })[0]];\n" +
            "client.createRoot(document.getElementById('sample')).render(React.createElement(Sample));\n");
    });
    done();
}));

gulp.task('new-window-bundle', function (done) {
    var categories = {};
    getConfigSamples().forEach(function (s) {
        if (fs.existsSync('./samples/' + s.category + '/' + s.name + '/app/index.js')) {
            (categories[s.category] = categories[s.category] || {})[s.category + '/' + s.name + '/app/index.min'] = './samples/' + s.category + '/' + s.name + '/app/index.js';
        }
    });
    var sampleBase = path.resolve('./samples/sample-base.js');
    var configs = Object.keys(categories).map(function (cat) {
        return {
            mode: 'production',
            context: path.resolve('.'),
            entry: categories[cat],
            output: { path: path.resolve('.'), filename: '[name].js' },
            devtool: false,
            optimization: {
                minimize: false,
                runtimeChunk: false,
                splitChunks: { cacheGroups: { vendor: { test: /node_modules/, chunks: 'initial', name: cat + '.min', priority: 10, enforce: true } } }
            },
            module: webpackConfig.module,
            plugins: [new webpack.NormalModuleReplacementPlugin(/^\.\.\/common\/sample-base$/, function (resource) {
                resource.request = sampleBase;
            })]
        };
    });
    if (!configs.length) {
        return done();
    }
    webpack(configs, function (err, stats) {
        if (err || stats.hasErrors()) {
            console.error(err || stats.toString({ all: false, errors: true }));
            return done(err || new Error('new-window bundle failed'));
        }
        done();
    });
});
gulp.task('new-window', gulp.series('new-window-pages', 'new-window-bundle'));

gulp.task('react-build', gulp.series(function (done) {
    runSequence('copy-assets','create-locale','generate-router','source-files','styles','scripts','bundle','new-window', done);
}));

gulp.task('bundle', gulp.series(function () {
    return gulp.src("./src/common/index.js")
    .pipe(gulpWebpack(webpackConfig, webpack))
    .pipe(gulp.dest('dist/'));
}));

function getStringWithOutDescription(code, descRegex) {
        var lines = code.split('\n');
        var desStartLine = null;
        var desEndLine = null;
        var desInsideDivCnt = 0;
        for (var i = 0; i < lines.length; i++) {
            var curLine = lines[i];
            if (desStartLine !== null) {
                if (/<div/g.test(curLine)) {
                    desInsideDivCnt = desInsideDivCnt + 1;
                }
                if (desInsideDivCnt && /<\/div>/g.test(curLine)) {
                    desInsideDivCnt = desInsideDivCnt - 1;
                } else if (!desEndLine && /<\/div>/g.test(curLine)) {
                    desEndLine = i + 1;
                }
            }
            if (descRegex.test(curLine)) {
                desStartLine = i;
	
            }
        }
        if (desEndLine && (desStartLine !== null)) {
            lines.splice(desStartLine, desEndLine - desStartLine);
        }
        return lines.join('\n');
    }
gulp.task('serve-max', gulp.series('react-build', function (done) {
    var browserSync = require('browser-sync');
    var bs = browserSync.create('Essential JS 2 react');
    var options = {
        server: {
            baseDir: './'
        },
        ui: false
    };
    bs.init(options, done);
}));
