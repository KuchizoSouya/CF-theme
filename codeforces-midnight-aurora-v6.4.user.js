// ==UserScript==
// @name         Codeforces Midnight Aurora v6.4
// @namespace    https://tampermonkey.net/
// @version      6.4
// @description  Midnight Aurora - refined dark UI, readable math, and clean submission states
// @match        *://codeforces.com/*
// @match        *://*.codeforces.com/*
// @run-at       document-start
// @grant        GM_addStyle
// ==/UserScript==

(() => {
    'use strict';

    const CFG = {
        bgImage: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXCIhKLlSQWNfPBG55NgamToPCwWwX-spVMKU4pFgCjZbcSHEad2HlyfLy&s=10',
        logoImage: 'https://img.magnific.com/free-photo/anime-eyes-illustration_23-2151660510.jpg?semt=ais_hybrid&w=740&q=80',

        overlay: 'rgba(5, 9, 19, 0.75)',
        panel: 'rgba(12, 18, 32, 0.95)',
        surface: 'rgba(19, 28, 46, 0.94)',
        surfaceHover: 'rgba(34, 47, 72, 0.98)',
        border: 'rgba(148, 178, 220, 0.16)',
        borderHover: 'rgba(125, 190, 255, 0.55)',

        text: '#edf4ff',
        textBright: '#ffffff',
        muted: '#b8c8df',
        accent: '#91caff',
        accentBright: '#c1e4ff',
        math: '#f4f8ff',

        green: 'rgba(11, 67, 53, 0.96)',
        greenBorder: '#36c99b',
        greenText: '#c4ffe9',
        red: 'rgba(83, 29, 46, 0.96)',
        redBorder: '#fa718f',
        redText: '#ffd2dc',

        font: '"Inter", "Segoe UI", "Roboto", "Noto Sans", sans-serif',
        mono: '"Cascadia Code", "Consolas", "SFMono-Regular", monospace'
    };

    const css = `
        :root {
            color-scheme: dark;
            --cf-bg: url("${CFG.bgImage}");
            --cf-overlay: ${CFG.overlay};
            --cf-panel: ${CFG.panel};
            --cf-surface: ${CFG.surface};
            --cf-surface-hover: ${CFG.surfaceHover};
            --cf-border: ${CFG.border};
            --cf-border-hover: ${CFG.borderHover};
            --cf-text: ${CFG.text};
            --cf-bright: ${CFG.textBright};
            --cf-muted: ${CFG.muted};
            --cf-accent: ${CFG.accent};
            --cf-accent-bright: ${CFG.accentBright};
            --cf-math: ${CFG.math};
            --cf-green: ${CFG.green};
            --cf-green-border: ${CFG.greenBorder};
            --cf-green-text: ${CFG.greenText};
            --cf-red: ${CFG.red};
            --cf-red-border: ${CFG.redBorder};
            --cf-red-text: ${CFG.redText};
            --cf-font: ${CFG.font};
            --cf-mono: ${CFG.mono};
        }

        *,
        *::before,
        *::after {
            box-sizing: border-box;
        }

        html {
            min-height: 100%;
            background: #080d18 !important;
            scroll-behavior: smooth;
        }

        body {
            min-height: 100vh !important;
            margin: 0 !important;
            color: var(--cf-text) !important;
            background-color: #080d18 !important;
            background-image: linear-gradient(var(--cf-overlay), var(--cf-overlay)), var(--cf-bg) !important;
            background-position: center, center !important;
            background-size: cover, cover !important;
            background-repeat: no-repeat, no-repeat !important;
            background-attachment: fixed, fixed !important;
            font: 500 14px/1.55 var(--cf-font) !important;
            letter-spacing: 0.12px;
        }

        ::selection {
            color: #fff !important;
            background: rgba(95, 164, 255, 0.38) !important;
        }

        a,
        button,
        input,
        select,
        textarea {
            transition: color 0.16s ease, background 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease !important;
        }

        /* Page surfaces */
        #header,
        #pageContent,
        #footer,
        .problem-statement {
            color: var(--cf-text) !important;
            background: var(--cf-panel) !important;
            border: 1px solid var(--cf-border) !important;
            border-radius: 13px !important;
            box-shadow: 0 12px 35px rgba(0, 0, 0, 0.27), inset 0 1px 0 rgba(255, 255, 255, 0.035) !important;
            backdrop-filter: blur(13px);
            -webkit-backdrop-filter: blur(13px);
        }

        #header {
            min-height: 0 !important;
            height: auto !important;
            margin-top: 12px !important;
            padding: 12px 16px !important;
            overflow: visible !important;
        }

        #pageContent {
            margin-top: 13px !important;
            padding: 17px 19px !important;
        }

        #footer {
            margin: 18px 0 22px !important;
            padding: 14px !important;
            color: var(--cf-muted) !important;
        }

        .problem-statement {
            padding: 22px 25px !important;
            color: #eaf2ff !important;
            font-size: 15px !important;
            line-height: 1.8 !important;
        }

        #body,
        #sidebar,
        .bottom-links,
        .rtable {
            background: transparent !important;
        }

        /* Type and links */
        body,
        #pageContent,
        #sidebar,
        #footer,
        .roundbox,
        .ttypography {
            color: var(--cf-text) !important;
        }

        #pageContent p,
        #pageContent li,
        #pageContent td,
        #pageContent th,
        #pageContent label,
        #sidebar p,
        #sidebar li,
        #sidebar td,
        .ttypography p,
        .ttypography li,
        .problem-statement p,
        .problem-statement li {
            color: #e7efff !important;
        }

        .problem-statement div,
        .problem-statement span:not(.MathJax):not(.MathJax_Display):not(.MathJax_SVG):not(.MathJax_SVG_Display):not(.MathJax_CHTML):not([class*="mjx"]) {
            color: var(--cf-text);
        }

        h1,
        h2,
        h3,
        h4,
        h5,
        h6 {
            color: var(--cf-bright) !important;
            font-weight: 750 !important;
            letter-spacing: 0.15px !important;
        }

        h1 { font-size: 25px !important; }
        h2 { font-size: 21px !important; }
        h3 { font-size: 18px !important; }

        .problem-statement .header .title {
            color: #fff !important;
            font-size: 21px !important;
            font-weight: 850 !important;
        }

        .problem-statement .section-title {
            margin: 18px 0 8px !important;
            color: #b9dfff !important;
            font-size: 16px !important;
            font-weight: 800 !important;
        }

        .problem-statement strong,
        .problem-statement b {
            color: #fff !important;
            font-weight: 750 !important;
        }

        .problem-statement em,
        .problem-statement i {
            color: #d5e4ff !important;
        }

        .caption,
        .notice,
        .note,
        .small,
        .time-limit,
        .memory-limit,
        .input-file,
        .output-file {
            color: var(--cf-muted) !important;
        }

        a {
            color: var(--cf-accent) !important;
            font-weight: 600 !important;
            text-decoration-color: rgba(145, 202, 255, 0.35) !important;
            text-underline-offset: 3px;
        }

        a:hover {
            color: var(--cf-accent-bright) !important;
            text-decoration-color: var(--cf-accent-bright) !important;
        }

        #header a,
        #sidebar a {
            color: var(--cf-accent) !important;
        }

        #header a:hover,
        #sidebar a:hover {
            color: #fff !important;
        }

        /* Main navigation */
        .menu-box,
        .menu-list,
        .menu-list li {
            min-height: 0 !important;
            height: auto !important;
            max-height: none !important;
            overflow: visible !important;
            background: transparent !important;
        }

        .menu-list {
            display: flex !important;
            flex-wrap: wrap !important;
            align-items: center !important;
            gap: 4px !important;
            margin: 8px 0 0 !important;
            padding: 0 !important;
        }

        .menu-list li {
            display: inline-flex !important;
            align-items: center !important;
            float: none !important;
            margin: 0 !important;
            padding: 0 !important;
        }

        .menu-list li a {
            display: inline-flex !important;
            align-items: center !important;
            height: auto !important;
            padding: 7px 11px !important;
            color: #dceaff !important;
            background: transparent !important;
            border: 1px solid transparent !important;
            border-radius: 7px !important;
            font-size: 13px !important;
            font-weight: 750 !important;
            letter-spacing: 0.3px;
            line-height: 1.35 !important;
            text-decoration: none !important;
        }

        .menu-list li a:hover {
            color: #fff !important;
            background: rgba(91, 141, 211, 0.18) !important;
            border-color: var(--cf-border) !important;
        }

        .menu-list li.current a {
            color: #fff !important;
            background: rgba(83, 135, 217, 0.22) !important;
            border-color: var(--cf-border-hover) !important;
        }

        /* Contest sub-navigation */
        .second-level-menu {
            position: relative !important;
            z-index: 2 !important;
            margin-bottom: 14px !important;
            padding: 9px !important;
            background: rgba(12, 19, 34, 0.92) !important;
            border: 1px solid var(--cf-border) !important;
            border-radius: 10px !important;
            overflow: visible !important;
        }

        .second-level-menu-list {
            display: flex !important;
            flex-wrap: wrap !important;
            align-items: center !important;
            gap: 7px !important;
            margin: 0 !important;
            padding: 0 !important;
        }

        .second-level-menu-list li {
            display: inline-flex !important;
            align-items: center !important;
            margin: 0 !important;
            padding: 0 !important;
            list-style: none !important;
            background: rgba(27, 39, 62, 0.88) !important;
            border: 1px solid rgba(148, 178, 220, 0.14) !important;
            border-radius: 7px !important;
            overflow: hidden !important;
        }

        .second-level-menu-list li a,
        .second-level-menu-list li a *,
        .second-level-menu-list li > * {
            display: inline-flex !important;
            align-items: center !important;
            background: transparent !important;
            border: 0 !important;
            border-radius: 0 !important;
            box-shadow: none !important;
        }

        .second-level-menu-list li a {
            padding: 8px 13px !important;
            color: #dceaff !important;
            font-size: 12px !important;
            font-weight: 750 !important;
            line-height: 1.35 !important;
            text-decoration: none !important;
        }

        .second-level-menu-list li.current,
        .second-level-menu-list li.active,
        .second-level-menu-list li.selected,
        .second-level-menu-list li:has(a.current),
        .second-level-menu-list li:hover {
            background: rgba(65, 115, 190, 0.45) !important;
            border-color: var(--cf-border-hover) !important;
        }

        .second-level-menu-list li.current a,
        .second-level-menu-list li.active a,
        .second-level-menu-list li.selected a,
        .second-level-menu-list li a.current,
        .second-level-menu-list li:hover a,
        .second-level-menu-list li.current a *,
        .second-level-menu-list li.active a *,
        .second-level-menu-list li.selected a *,
        .second-level-menu-list li a.current *,
        .second-level-menu-list li:hover a * {
            color: #fff !important;
        }

        /* Cards and tables */
        .roundbox,
        .menu-box,
        .datatable,
        .contest-state {
            color: var(--cf-text) !important;
            background: var(--cf-surface) !important;
            border: 1px solid var(--cf-border) !important;
            border-radius: 11px !important;
            box-shadow: 0 7px 20px rgba(0, 0, 0, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.025) !important;
        }

        .roundbox {
            margin-bottom: 13px !important;
            padding: 13px !important;
        }

        .roundbox-lt,
        .roundbox-rt,
        .roundbox-lb,
        .roundbox-rb,
        .lt,
        .rt,
        .lb,
        .rb,
        .ilt,
        .irt {
            background: transparent !important;
        }

        .datatable {
            max-width: 100% !important;
            overflow-x: auto !important;
        }

        .datatable table {
            width: 100% !important;
            border-collapse: separate !important;
            border-spacing: 0 !important;
        }

        .datatable th,
        .datatable td {
            padding: 11px 12px !important;
            border-color: rgba(148, 178, 220, 0.13) !important;
            vertical-align: middle !important;
        }

        .datatable th {
            color: #fff !important;
            background: #1d2a43 !important;
            font-size: 13px !important;
            font-weight: 800 !important;
        }

        .datatable td {
            color: var(--cf-text) !important;
            background: rgba(13, 21, 37, 0.88) !important;
            font-weight: 550 !important;
        }

        .datatable tr:hover td {
            background: var(--cf-surface-hover) !important;
        }

        .problems {
            color: var(--cf-text) !important;
            border-collapse: separate !important;
            border-spacing: 0 !important;
        }

        .problems th {
            padding: 11px 10px !important;
            color: #fff !important;
            background: #1d2b45 !important;
            border: 1px solid var(--cf-border) !important;
            font-weight: 800 !important;
        }

        .problems td {
            padding: 11px 10px !important;
            color: #e9f2ff !important;
            background: rgba(14, 23, 39, 0.94) !important;
            border: 1px solid rgba(148, 178, 220, 0.13) !important;
            font-weight: 550 !important;
        }

        .problems tr:hover td {
            background: rgba(42, 60, 91, 0.95) !important;
            border-color: rgba(145, 202, 255, 0.32) !important;
        }

        .problems td a {
            color: #a9d7ff !important;
            font-weight: 750 !important;
        }

        .problems td a:hover {
            color: #fff !important;
        }

        /* Submit action cell stays neutral unless its row has a verdict. */
        .problems td:has(> a[href*="submit"]),
        .problems td:has(> img[src*="paper"]) {
            background: rgba(20, 33, 54, 0.94) !important;
            background-image: none !important;
            border-color: rgba(148, 178, 220, 0.18) !important;
        }

        .problems td img[src*="paper"] {
            filter: brightness(1.15) contrast(1.1) !important;
            opacity: 0.95 !important;
        }

        .problems td a[href*="submit"] {
            color: #dceaff !important;
            text-decoration: none !important;
        }

        .accepted-problem,
        .accepted-problem td,
        .problems tr.accepted-problem td,
        .problems td.accepted-problem,
        .problems .verdict-accepted,
        .problems td[class*="accepted"] {
            color: var(--cf-green-text) !important;
            background: var(--cf-green) !important;
            border-color: var(--cf-green-border) !important;
            font-weight: 750 !important;
        }

        .accepted-problem a,
        .accepted-problem td a,
        .problems tr.accepted-problem td a {
            color: #a7f3d0 !important;
        }

        .rejected-problem,
        .rejected-problem td,
        .problems tr.rejected-problem td,
        .problems td.rejected-problem,
        .problems .verdict-rejected,
        .problems .verdict-failed,
        .problems .verdict-wrong-answer,
        .problems td[class*="rejected"] {
            color: var(--cf-red-text) !important;
            background: var(--cf-red) !important;
            border-color: var(--cf-red-border) !important;
            font-weight: 750 !important;
        }

        .rejected-problem a,
        .rejected-problem td a,
        .problems tr.rejected-problem td a {
            color: #ffc1d0 !important;
        }

        /* Sidebar */
        #sidebar {
            color: var(--cf-text) !important;
        }

        #sidebar ul {
            list-style: none !important;
        }

        #sidebar li {
            margin-bottom: 5px !important;
        }

        #sidebar li a {
            display: block !important;
            padding: 8px 10px !important;
            color: #dceaff !important;
            background: rgba(23, 35, 56, 0.92) !important;
            border: 1px solid rgba(148, 178, 220, 0.10) !important;
            border-radius: 7px !important;
            font-size: 12px !important;
            font-weight: 650 !important;
            line-height: 1.5 !important;
            text-decoration: none !important;
        }

        #sidebar li a:hover {
            color: #fff !important;
            background: rgba(55, 83, 126, 0.65) !important;
            border-color: var(--cf-border-hover) !important;
        }

        #sidebar h1,
        #sidebar h2,
        #sidebar h3,
        #sidebar .caption {
            color: var(--cf-accent-bright) !important;
        }

        /* MathJax and rendered formulas */
        .MathJax,
        .MathJax_Display,
        .MathJax_SVG,
        .MathJax_SVG_Display,
        .MathJax_CHTML,
        .tex-span,
        .tex-formula,
        mjx-container,
        mjx-container *,
        .MathJax *,
        .MathJax_SVG *,
        .MathJax_CHTML *,
        math,
        math * {
            color: var(--cf-math) !important;
            background-color: transparent !important;
        }

        .MathJax svg,
        .MathJax_SVG svg,
        .MathJax_SVG_Display svg,
        .MathJax_CHTML svg,
        mjx-container svg,
        svg.MJX-TEX {
            color: var(--cf-math) !important;
            fill: var(--cf-math) !important;
        }

        .MathJax svg *,
        .MathJax_SVG svg *,
        .MathJax_SVG_Display svg *,
        .MathJax_CHTML svg *,
        mjx-container svg *,
        svg.MJX-TEX * {
            fill: currentColor !important;
            stroke: currentColor !important;
        }

        .problem-statement img[src*="math"],
        .problem-statement img[src*="latex"],
        .problem-statement img[src*="tex"],
        .problem-statement img[class*="math"],
        .problem-statement img[class*="tex"],
        .ttypography img[src*="math"],
        .ttypography img[src*="latex"],
        .ttypography img[src*="tex"],
        .MathJax img,
        mjx-container img {
            filter: invert(0.92) hue-rotate(180deg) brightness(1.15) contrast(1.25) !important;
            background: transparent !important;
        }

        .MathJax_Display,
        mjx-container[display="true"] {
            display: block !important;
            margin: 0.65em 0 !important;
            padding: 3px 0 !important;
            overflow-x: auto !important;
            overflow-y: hidden !important;
        }

        /* Dialogs and source popups */
        .ui-widget-overlay,
        #facebox_overlay {
            background: rgba(3, 6, 14, 0.78) !important;
            opacity: 1 !important;
        }

        .ui-dialog,
        #facebox,
        #facebox .popup,
        #facebox .content,
        .popup,
        .modal,
        .modal-content,
        .submission-viewer,
        div[id*="submission"],
        div[class*="submission-dialog"],
        div[class*="source-popup"] {
            color: var(--cf-text) !important;
            background: #0e1627 !important;
            border: 1px solid rgba(148, 178, 220, 0.24) !important;
            border-radius: 12px !important;
            box-shadow: 0 20px 55px rgba(0, 0, 0, 0.65) !important;
        }

        .ui-dialog-titlebar,
        .ui-widget-header,
        .modal-header {
            color: #fff !important;
            background: #162238 !important;
            border: 0 !important;
            border-bottom: 1px solid var(--cf-border) !important;
            border-radius: 12px 12px 0 0 !important;
        }

        .ui-dialog-title,
        .ui-dialog-content,
        .ui-dialog-content p,
        .ui-dialog-content span,
        .ui-dialog-content div,
        #facebox .content p,
        #facebox .content span,
        #facebox .content div {
            color: var(--cf-text) !important;
        }

        .ui-dialog-titlebar-close,
        .ui-button-icon-only,
        #facebox .close {
            color: #fff !important;
            background: #1f304d !important;
            border: 1px solid rgba(148, 178, 220, 0.28) !important;
            border-radius: 6px !important;
        }

        /* Code and sample blocks */
        pre,
        ol.linenums,
        ol.linenums li {
            color: #e2eeff !important;
            background: #070d19 !important;
            border-color: rgba(125, 166, 225, 0.22) !important;
            font-family: var(--cf-mono) !important;
            font-size: 13px !important;
            line-height: 1.65 !important;
        }

        pre {
            max-width: 100% !important;
            margin: 0.7em 0 !important;
            padding: 13px 15px !important;
            border: 1px solid rgba(125, 166, 225, 0.22) !important;
            border-radius: 9px !important;
            overflow-x: auto !important;
        }

        .sample-test .input,
        .sample-test .output,
        .sample-tests .input,
        .sample-tests .output {
            color: #eef5ff !important;
            background: #0b1324 !important;
        }

        .sample-test .input .title,
        .sample-test .output .title,
        .sample-tests .input .title,
        .sample-tests .output .title {
            color: #fff !important;
            background: #132038 !important;
        }

        .sample-test .input pre *,
        .sample-test .output pre *,
        .sample-tests .input pre *,
        .sample-tests .output pre *,
        [class*="test-example-line"],
        [class*="test-example-line"] * {
            color: #eaf2ff !important;
            background: #070d19 !important;
            background-image: none !important;
        }

        code {
            color: #c5e5ff !important;
            font-family: var(--cf-mono) !important;
        }

        .problem-statement code {
            padding: 1px 4px;
            background: rgba(94, 139, 198, 0.14);
            border-radius: 4px;
        }

        /* Submission form and editor */
        .submit-form,
        .submitForm,
        form[action*="submit"] {
            padding: 16px !important;
            color: var(--cf-text) !important;
            background: rgba(10, 17, 31, 0.97) !important;
            border: 1px solid var(--cf-border) !important;
            border-radius: 11px !important;
        }

        select,
        input[type="text"],
        input[type="number"],
        input[type="search"],
        input[type="password"],
        textarea {
            padding: 8px 10px !important;
            color: #f1f6ff !important;
            background: #141f34 !important;
            border: 1px solid rgba(148, 178, 220, 0.27) !important;
            border-radius: 7px !important;
            font-family: var(--cf-font) !important;
            font-weight: 550 !important;
        }

        select {
            min-height: 35px !important;
        }

        select option,
        select optgroup {
            color: #f1f6ff !important;
            background: #141f34 !important;
        }

        select:focus,
        input:focus,
        textarea:focus {
            outline: 0 !important;
            border-color: #72baff !important;
            box-shadow: 0 0 0 3px rgba(96, 165, 250, 0.16) !important;
        }

        textarea[name="source"],
        #sourceCodeTextarea,
        .submit-form textarea,
        .submitForm textarea,
        #editor,
        .ace_editor,
        .CodeMirror {
            color: #e5efff !important;
            background: #0b1220 !important;
            border: 1px solid #344765 !important;
            border-radius: 9px !important;
            font-family: var(--cf-mono) !important;
        }

        .ace_gutter,
        .ace-tm .ace_gutter,
        .CodeMirror-gutters {
            color: #829ab9 !important;
            background: #111c30 !important;
            border-right: 1px solid #2b3e5b !important;
        }

        .ace_gutter-active-line {
            color: #fff !important;
            background: #263b5b !important;
        }

        .ace_marker-layer .ace_active-line,
        .CodeMirror-activeline-background {
            background: rgba(66, 105, 157, 0.22) !important;
        }

        .ace_marker-layer .ace_selection,
        .CodeMirror-selected {
            background: #34577f !important;
        }

        .ace_cursor,
        .CodeMirror-cursor {
            border-left: 2px solid #fff !important;
        }

        .ace_keyword,
        .ace_storage,
        .ace_meta {
            color: #c4b5fd !important;
            font-weight: 700 !important;
        }

        .ace_string { color: #9be6b5 !important; }
        .ace_comment { color: #8398b5 !important; font-style: italic !important; }
        .ace_constant,
        .ace_numeric { color: #ffd479 !important; }
        .ace_support,
        .ace_function { color: #83d5ff !important; }
        .ace_variable { color: #e5c7ff !important; }

        /* Buttons */
        input[type="submit"],
        button,
        .submit,
        a.button,
        .button {
            padding: 8px 15px !important;
            color: #fff !important;
            background: linear-gradient(135deg, #263f63, #304d76) !important;
            border: 1px solid rgba(147, 197, 253, 0.34) !important;
            border-radius: 8px !important;
            font-family: var(--cf-font) !important;
            font-weight: 750 !important;
            cursor: pointer !important;
            text-decoration: none !important;
        }

        input[type="submit"]:hover,
        button:hover,
        .submit:hover,
        a.button:hover,
        .button:hover {
            background: linear-gradient(135deg, #365780, #416797) !important;
            border-color: var(--cf-accent) !important;
            box-shadow: 0 4px 15px rgba(69, 133, 211, 0.19) !important;
        }

        /* Browser chrome */
        ::-webkit-scrollbar {
            width: 9px;
            height: 9px;
        }

        ::-webkit-scrollbar-track {
            background: rgba(8, 14, 26, 0.8);
            border-radius: 10px;
        }

        ::-webkit-scrollbar-thumb {
            background: rgba(112, 145, 190, 0.43);
            border: 2px solid rgba(8, 14, 26, 0.8);
            border-radius: 10px;
        }

        ::-webkit-scrollbar-thumb:hover {
            background: rgba(145, 202, 255, 0.7);
        }

        img {
            max-width: 100%;
        }

        hr {
            border: 0 !important;
            border-top: 1px solid var(--cf-border) !important;
        }

        :focus-visible {
            outline: 2px solid var(--cf-accent) !important;
            outline-offset: 2px !important;
        }

        @media (max-width: 768px) {
            body {
                background-attachment: scroll !important;
            }

            #pageContent {
                padding: 10px !important;
            }

            .problem-statement {
                padding: 14px !important;
            }

            .second-level-menu-list {
                gap: 5px !important;
            }
        }

        @media (prefers-reduced-motion: reduce) {
            *,
            *::before,
            *::after {
                scroll-behavior: auto !important;
                transition: none !important;
            }
        }
    `;

    function applyStyle() {
        if (typeof GM_addStyle === 'function') {
            GM_addStyle(css);
            return;
        }

        const inject = () => {
            if (!document.head) return;

            const style = document.createElement('style');
            style.textContent = css;
            document.head.appendChild(style);
        };

        if (document.head) {
            inject();
        } else {
            document.addEventListener('DOMContentLoaded', inject, { once: true });
        }
    }

    function fixLogo() {
        const logoImg = document.querySelector('#header > div:first-child a img');
        if (!logoImg || logoImg.dataset.cfAuroraLogo === '1') {
            return Boolean(logoImg);
        }

        logoImg.src = CFG.logoImage;
        logoImg.removeAttribute('srcset');
        logoImg.alt = 'Codeforces';

        const logoStyles = {
            height: '58px',
            width: 'auto',
            'max-width': '170px',
            'object-fit': 'cover',
            'border-radius': '9px',
            'box-shadow': '0 4px 15px rgba(75, 135, 255, 0.22)'
        };

        Object.entries(logoStyles).forEach(([property, value]) => {
            logoImg.style.setProperty(property, value, 'important');
        });

        logoImg.dataset.cfAuroraLogo = '1';
        return true;
    }

    function setupLogoObserver() {
        const observer = new MutationObserver(() => {
            if (fixLogo()) observer.disconnect();
        });

        const start = () => {
            if (!document.documentElement) return;
            if (fixLogo()) return;

            observer.observe(document.documentElement, {
                childList: true,
                subtree: true
            });
        };

        if (document.documentElement) {
            start();
        } else {
            document.addEventListener('DOMContentLoaded', start, { once: true });
        }
    }

    applyStyle();
    setupLogoObserver();
})();
