/* =====================================================================
   CharuStack — Native WTF CSS Study Hub (All 6 Real Course Files Imported)
   - CSS_Complete_Interactive_Demo.html (26 topics + quick ref)
   - CSS_Display_Property_Interactive_Demo.html (cheat sheet + interactive lab)
   - CSS_Box_Sizing_Content_Box_vs_Border_Box_Demo.html (interactive calculator)
   - CSS_Background_Property_Interactive_Demo.html (background lab)
   - combinators.html (selector visualizer)
   - CSS_Practice_Interactive_MCQs_and_Questions.html (38 MCQs + 60 Q&As)
   ===================================================================== */
window.WTF_CSS_DATA = {
  "completeTopics": [
    {
      "id": "css-t1",
      "num": 1,
      "title": "CSS Syntax",
      "desc": "A CSS rule consists of a selector and one or more declarations. Each declaration contains a property and a value.",
      "keyRule": "selector { property: value; }",
      "htmlCode": "<h1>Welcome</h1>\n<p>CSS changes presentation.</p>",
      "cssCode": "h1{\n  color:#3157d5;\n  text-align:center;\n  font-size:30px;\n}\n\np{\n  color:#667085;\n  font-size:18px;\n}",
      "note": "Important: A property-value pair is called a declaration. Multiple declarations inside the same rule are normally separated by semicolons."
    },
    {
      "id": "css-t2",
      "num": 2,
      "title": "Inline, Internal, and External CSS",
      "desc": "CSS can be attached directly to an element, placed inside a page, or stored in a separate stylesheet.",
      "keyRule": "",
      "htmlCode": "<!-- Inline -->\n<p style=\"color:#d92d20;\">Inline CSS</p>\n\n<!-- Internal -->\n<style>\n  .inside{ color:#3157d5; }\n</style>\n<p class=\"inside\">Internal CSS</p>\n\n<!-- External -->\n<link rel=\"stylesheet\" href=\"style.css\">\n<p class=\"outside\">External CSS</p>",
      "cssCode": ".outside{\n  color:#0f9d78;\n  font-weight:bold;\n}\n\n/* External CSS is reusable\n   across multiple pages. */",
      "note": "Inline: useful for isolated overrides. Internal: useful for page-specific styles. External: preferred for reusable, maintainable multi-page projects."
    },
    {
      "id": "css-t3",
      "num": 3,
      "title": "Cascade, Specificity, and Inheritance",
      "desc": "These three ideas explain why a particular CSS value finally appears in the browser.",
      "keyRule": "More specific selectors usually override less specific selectors.",
      "htmlCode": "<div class=\"cascade-box\">\n  <p>Element selector</p>\n  <p class=\"highlight\">Class selector</p>\n  <p class=\"highlight\" id=\"winner\">ID selector</p>\n\n  <div class=\"inherit-parent\">\n    Parent text\n    <span> → child inherits color</span>\n  </div>\n</div>",
      "cssCode": "p{ color:#667085; }\n\n.highlight{ color:#3157d5; }\n\n#winner{ color:#c11574; }\n\n.inherit-parent{\n  color:#0f766e;\n  font-weight:bold;\n}",
      "note": "Specificity: ID selectors are generally stronger than class selectors, which are stronger than element selectors. Inheritance: properties such as color and font-family often pass from parent to child; properties such as margin generally do not."
    },
    {
      "id": "css-t4",
      "num": 4,
      "title": "Basic Selectors",
      "desc": "Selectors identify which HTML elements a CSS rule should affect.",
      "keyRule": "",
      "htmlCode": "<p>Element selector</p>\n<p class=\"green\">Class selector</p>\n<p id=\"unique\">ID selector</p>",
      "cssCode": "/* Element */\np{ color:#3157d5; }\n\n/* Class */\n.green{ color:#0f9d78; }\n\n/* ID */\n#unique{\n  color:#c11574;\n  font-weight:bold;\n}\n\n/* Universal */\n*{ box-sizing:border-box; }\n\n/* Grouping */\nh1,h2,p{ font-family:Arial; }",
      "note": ""
    },
    {
      "id": "css-t5",
      "num": 5,
      "title": "Combinators and Attribute Selectors",
      "desc": "Combinators describe relationships between elements. Attribute selectors target elements using attributes or attribute values.",
      "keyRule": "",
      "htmlCode": "<article>\n  <p>Direct child paragraph</p>\n  <div><p>Nested paragraph</p></div>\n</article>\n\n<h4>Heading</h4>\n<p>Adjacent paragraph</p>\n<p class=\"sibling\">General sibling</p>\n\n<input type=\"text\" value=\"Attribute selector\">",
      "cssCode": "article p{\n  color:#3157d5;      /* descendant */\n}\n\narticle > p{\n  font-weight:bold;   /* direct child */\n}\n\nh4 + p{\n  text-decoration:underline;\n}\n\nh4 ~ .sibling{\n  color:#c2410c;\n}\n\ninput[type=\"text\"]{\n  border:2px solid #3157d5;\n}",
      "note": "Space = descendant, > = direct child, + = immediately following sibling, ~ = later siblings."
    },
    {
      "id": "css-t6",
      "num": 6,
      "title": "Pseudo-classes and Pseudo-elements",
      "desc": "A pseudo-class styles an element in a particular state or structural position. A pseudo-element styles a specific part of an element or generates decorative content.",
      "keyRule": "",
      "htmlCode": "<div class=\"pseudo-card\">Hover over this card</div>\n\n<ul class=\"pseudo-list\">\n  <li>First child</li>\n  <li>Second child</li>\n</ul>\n\n<p class=\"pseudo-text\">Pseudo-element example.</p>\n<p class=\"pseudo-label\">Generated content</p>",
      "cssCode": ".pseudo-card:hover{\n  background:#3157d5;\n  color:white;\n}\n\nli:first-child{ font-weight:bold; }\nli:nth-child(2){ color:#c11574; }\n\n.pseudo-text::first-letter{\n  font-size:32px;\n  color:#3157d5;\n}\n\n.pseudo-label::before{ content:\"★ \"; }\n.pseudo-label::after{ content:\" ✓\"; }",
      "note": ""
    },
    {
      "id": "css-t7",
      "num": 7,
      "title": "CSS Colors",
      "desc": "Common formats include named colors, RGB, HEX, and HSL. Alpha values can be added for transparency.",
      "keyRule": "",
      "htmlCode": "<div class=\"name\">Name</div>\n<div class=\"rgb\">RGB</div>\n<div class=\"hex\">HEX</div>\n<div class=\"hsl\">HSL</div>",
      "cssCode": ".name{ background:red; }\n.rgb{ background:rgb(49,87,213); }\n.hex{ background:#0f9d78; }\n.hsl{ background:hsl(325,72%,42%); }\n\n/* with alpha */\n.example{\n  background:rgba(49,87,213,.4);\n}",
      "note": ""
    },
    {
      "id": "css-t8",
      "num": 8,
      "title": "Backgrounds",
      "desc": "Background properties can apply colors, images, gradients, repeat behavior, positions, and sizing.",
      "keyRule": "",
      "htmlCode": "<div class=\"hero\">\n  CSS Background\n</div>",
      "cssCode": ".hero{\n  background:\n    linear-gradient(\n      rgba(19,35,74,.78),\n      rgba(49,87,213,.66)\n    ),\n    radial-gradient(\n      circle at top right,\n      #69e0c1,\n      transparent 45%\n    );\n\n  background-size:cover;\n  background-position:center;\n}",
      "note": ""
    },
    {
      "id": "css-t9",
      "num": 9,
      "title": "Text and Font Properties",
      "desc": "Typography controls readability, hierarchy, emphasis, alignment, spacing, and decoration.",
      "keyRule": "",
      "htmlCode": "<h3 class=\"headline\">Typography</h3>\n<p class=\"body-copy\">\n  Readable text needs sensible font size,\n  line height and spacing.\n</p>\n<p class=\"decorated\">Decorated text</p>",
      "cssCode": ".headline{\n  font-family:Georgia,serif;\n  font-size:30px;\n  font-weight:800;\n  letter-spacing:1px;\n  text-transform:uppercase;\n  text-align:center;\n}\n\n.body-copy{\n  line-height:1.9;\n  text-align:justify;\n}\n\n.decorated{\n  text-decoration:underline wavy;\n}",
      "note": ""
    },
    {
      "id": "css-t10",
      "num": 10,
      "title": "Border, Border Radius, and Shadow",
      "desc": "Borders define the visible edge of a box. Radius rounds corners. Box shadow adds depth around the element.",
      "keyRule": "",
      "htmlCode": "<div class=\"panel\">\n  Styled panel\n</div>",
      "cssCode": ".panel{\n  padding:18px;\n  border:4px dashed #3157d5;\n  border-radius:18px;\n\n  box-shadow:\n    0 8px 18px\n    rgba(49,87,213,.18);\n}",
      "note": ""
    },
    {
      "id": "css-t11",
      "num": 11,
      "title": "CSS Box Model",
      "desc": "Every rendered element is a rectangle composed of content, padding, border, and margin.",
      "keyRule": "Outside → Margin → Border → Padding → Content",
      "htmlCode": "<div class=\"box\">\n  Content\n</div>",
      "cssCode": ".box{\n  width:200px;        /* content width */\n  padding:20px;       /* inside spacing */\n  border:5px solid;   /* edge */\n  margin:30px;        /* outside spacing */\n}\n\n/* Total width with content-box:\n200 + 40 padding + 10 border = 250px\nMargin occupies additional outside space. */",
      "note": ""
    },
    {
      "id": "css-t12",
      "num": 12,
      "title": "box-sizing: content-box vs border-box",
      "desc": "border-box makes declared width include the content, padding, and border, which usually makes layout calculations easier.",
      "keyRule": "",
      "htmlCode": "<div class=\"content-box\">content-box</div>\n<div class=\"border-box\">border-box</div>",
      "cssCode": ".content-box,\n.border-box{\n  width:180px;\n  padding:20px;\n  border:8px solid #3157d5;\n}\n\n.content-box{\n  box-sizing:content-box;\n}\n\n.border-box{\n  box-sizing:border-box;\n}",
      "note": ""
    },
    {
      "id": "css-t13",
      "num": 13,
      "title": "Width, Height, min/max Constraints",
      "desc": "Fixed dimensions set exact sizes, while min/max constraints allow elements to adapt without becoming too small or too large.",
      "keyRule": "",
      "htmlCode": "<div class=\"fixed\">Fixed size</div>\n<div class=\"max\">Responsive with max-width</div>",
      "cssCode": ".fixed{\n  width:220px;\n  height:70px;\n}\n\n.max{\n  width:100%;\n  max-width:330px;\n  min-height:70px;\n}",
      "note": ""
    },
    {
      "id": "css-t14",
      "num": 14,
      "title": "display and visibility",
      "desc": "display controls how an element participates in layout. visibility:hidden hides an element but preserves its space; display:none removes it from layout.",
      "keyRule": "",
      "htmlCode": "<span>Inline A</span>\n<span>Inline B</span>\n\n<span class=\"block\">Block</span>\n<span class=\"inline-block\">Inline-block</span>\n\n<span class=\"hidden\">Hidden</span>",
      "cssCode": "span{ display:inline; }\n\n.block{ display:block; }\n\n.inline-block{\n  display:inline-block;\n  width:130px;\n  height:50px;\n}\n\n.hidden-by-visibility{\n  visibility:hidden;\n}\n\n.hidden-by-display{\n  display:none;\n}",
      "note": ""
    },
    {
      "id": "css-t15",
      "num": 15,
      "title": "Overflow",
      "desc": "Overflow controls what happens when content is larger than the element's box.",
      "keyRule": "",
      "htmlCode": "<div class=\"scroll-box\">\n  Long content...\n</div>",
      "cssCode": ".scroll-box{\n  height:115px;\n  overflow:auto;\n}\n\n/* Other values:\n   visible | hidden | scroll | clip */",
      "note": ""
    },
    {
      "id": "css-t16",
      "num": 16,
      "title": "Positioning: static, relative, absolute, fixed, sticky",
      "desc": "Positioning changes how elements are placed relative to normal document flow, containing blocks, or the viewport.",
      "keyRule": "",
      "htmlCode": "<div class=\"stage\">\n  <div class=\"sticky\">Sticky</div>\n  <div class=\"relative\">Relative</div>\n  <div class=\"absolute\">Absolute</div>\n  <div class=\"fixed\">Fixed concept</div>\n</div>",
      "cssCode": ".stage{ position:relative; }\n\n.relative{\n  position:relative;\n  left:16px;\n}\n\n.absolute{\n  position:absolute;\n  right:12px;\n  top:75px;\n}\n\n.sticky{\n  position:sticky;\n  top:0;\n}\n\n.fixed{\n  position:fixed;\n  right:10px;\n  bottom:10px;\n}",
      "note": "Absolute positioning: searches for the nearest ancestor whose position is not static. Fixed: is normally anchored to the viewport. The fixed example is visually contained here to avoid covering the page."
    },
    {
      "id": "css-t17",
      "num": 17,
      "title": "z-index and Stacking",
      "desc": "z-index influences which positioned element appears in front when elements overlap. It operates within stacking contexts.",
      "keyRule": "",
      "htmlCode": "<div class=\"box z1\">z-index:1</div>\n<div class=\"box z2\">z-index:2</div>\n<div class=\"box z3\">z-index:3</div>",
      "cssCode": ".box{ position:absolute; }\n\n.z1{ z-index:1; }\n.z2{ z-index:2; }\n.z3{ z-index:3; }",
      "note": ""
    },
    {
      "id": "css-t18",
      "num": 18,
      "title": "Float and Clear",
      "desc": "Float was historically used for layouts, but its strongest modern use is allowing text to wrap around media. Flexbox and Grid are preferred for page layout.",
      "keyRule": "",
      "htmlCode": "<div class=\"article\">\n  <img alt=\"\">\n  <p>Text wraps beside the floated image...</p>\n</div>",
      "cssCode": "img{\n  float:left;\n  margin:0 12px 8px 0;\n}\n\n.article::after{\n  content:\"\";\n  display:block;\n  clear:both;\n}",
      "note": ""
    },
    {
      "id": "css-t19",
      "num": 19,
      "title": "Flexbox",
      "desc": "Flexbox is a one-dimensional layout system designed to arrange items primarily along a row or a column.",
      "keyRule": "",
      "htmlCode": "<div class=\"container\">\n  <div>1</div>\n  <div>2</div>\n  <div>3</div>\n</div>",
      "cssCode": ".container{\n  display:flex;\n  flex-direction:row;\n  justify-content:space-between;\n  align-items:center;\n  gap:10px;\n  flex-wrap:wrap;\n}\n\n.container div{\n  flex:1 1 90px;\n}",
      "note": "Main axis: controlled mainly by justify-content. Cross axis: controlled mainly by align-items. The direction changes when flex-direction changes."
    },
    {
      "id": "css-t20",
      "num": 20,
      "title": "CSS Grid",
      "desc": "Grid is a two-dimensional layout system designed to control rows and columns together.",
      "keyRule": "",
      "htmlCode": "<div class=\"grid\">\n  <div>1</div>\n  <div>2</div>\n  <div>3</div>\n  <div class=\"wide\">4 spans two columns</div>\n</div>",
      "cssCode": ".grid{\n  display:grid;\n  grid-template-columns:\n    repeat(3,1fr);\n  gap:10px;\n}\n\n.wide{\n  grid-column:span 2;\n}",
      "note": ""
    },
    {
      "id": "css-t21",
      "num": 21,
      "title": "CSS Units",
      "desc": "Absolute units have fixed physical/reference sizes; relative units depend on another measurement such as a parent, root font size, or viewport.",
      "keyRule": "",
      "htmlCode": "<div class=\"px\">180px width</div>\n<div class=\"percent\">70% width</div>\n<div class=\"rem\">1.3rem font</div>\n<div class=\"vw\">Viewport-related font</div>",
      "cssCode": ".px{ width:180px; }\n\n.percent{ width:70%; }\n\n.rem{ font-size:1.3rem; }\n\n/* em → current/parent font context\n   rem → root font-size\n   vh → viewport height\n   vw → viewport width */",
      "note": ""
    },
    {
      "id": "css-t22",
      "num": 22,
      "title": "CSS Custom Properties and Functions",
      "desc": "Custom properties store reusable values. Functions calculate or transform values at runtime.",
      "keyRule": "",
      "htmlCode": "<div class=\"component\">\n  Reusable design values\n</div>",
      "cssCode": ":root{\n  --main-color:#3157d5;\n  --space:14px;\n}\n\n.component{\n  color:var(--main-color);\n  padding:var(--space);\n\n  width:calc(100% - 20px);\n\n  font-size:\n    clamp(16px,2vw,24px);\n}\n\n/* Other useful functions:\n   min(), max(), rgb(), url() */",
      "note": ""
    },
    {
      "id": "css-t23",
      "num": 23,
      "title": "Transform and Transition",
      "desc": "transform changes visual geometry without normal document reflow. transition animates a property change smoothly between two states.",
      "keyRule": "",
      "htmlCode": "<div class=\"card\">\n  Hover me\n</div>",
      "cssCode": ".card{\n  transition:\n    transform .35s,\n    box-shadow .35s;\n}\n\n.card:hover{\n  transform:\n    translateX(20px)\n    rotate(3deg)\n    scale(1.06);\n\n  box-shadow:0 10px 20px\n    rgba(49,87,213,.25);\n}",
      "note": ""
    },
    {
      "id": "css-t24",
      "num": 24,
      "title": "CSS Animation and @keyframes",
      "desc": "Animations define multiple visual states over time. @keyframes describes those states; the animation property applies them.",
      "keyRule": "",
      "htmlCode": "<div class=\"box\"></div>",
      "cssCode": "@keyframes pulseMove{\n  0%{\n    transform:translateX(0);\n  }\n\n  50%{\n    transform:translateX(120px);\n  }\n\n  100%{\n    transform:translateX(0);\n  }\n}\n\n.box{\n  animation:\n    pulseMove 3s\n    ease-in-out infinite;\n}",
      "note": ""
    },
    {
      "id": "css-t25",
      "num": 25,
      "title": "Media Queries and Responsive Design",
      "desc": "Media queries apply CSS conditionally. They are commonly used to adapt layouts to different viewport widths.",
      "keyRule": "",
      "htmlCode": "<div class=\"cards\">\n  <div>A</div>\n  <div>B</div>\n  <div>C</div>\n</div>",
      "cssCode": ".cards{\n  display:grid;\n  grid-template-columns:\n    repeat(3,1fr);\n}\n\n@media(max-width:520px){\n  .cards{\n    grid-template-columns:1fr;\n  }\n}",
      "note": ""
    },
    {
      "id": "css-t26",
      "num": 26,
      "title": "Complete Example — Card Component",
      "desc": "This combines typography, spacing, color, background, border radius, shadow, transition, transform, display, and responsive sizing.",
      "keyRule": "",
      "htmlCode": "<div class=\"profile-card\">\n  <div class=\"avatar\"></div>\n  <h3>John Doe</h3>\n  <p>Web Developer</p>\n  <a href=\"#\">Contact</a>\n</div>",
      "cssCode": ".profile-card{\n  width:min(100%,320px);\n  background:white;\n  border-radius:18px;\n  padding:24px;\n  box-shadow:\n    0 12px 30px rgba(0,0,0,.12);\n  text-align:center;\n  transition:.3s;\n}\n\n.profile-card:hover{\n  transform:translateY(-5px);\n}\n\n.profile-card a{\n  display:inline-block;\n  background:#3157d5;\n  color:white;\n  padding:9px 14px;\n  border-radius:8px;\n  text-decoration:none;\n}",
      "note": ""
    }
  ],
  "quickRef": [
    [
      "Color",
      "color, background, opacity",
      "Foreground, background, transparency"
    ],
    [
      "Typography",
      "font-size, font-family, font-weight, line-height",
      "Text appearance and readability"
    ],
    [
      "Spacing",
      "margin, padding, gap",
      "Space outside, inside, and between elements"
    ],
    [
      "Sizing",
      "width, height, min-*, max-*, box-sizing",
      "Element dimensions and constraints"
    ],
    [
      "Layout",
      "display, flex, grid, float",
      "Placement and layout systems"
    ],
    [
      "Position",
      "position, top, right, bottom, left, z-index",
      "Precise placement and stacking"
    ],
    [
      "Effects",
      "box-shadow, transform, transition, animation",
      "Visual depth and motion"
    ]
  ],
  "displayCheatSheet": [
    [
      "display:inline",
      "No",
      "Yes",
      "Limited normal box sizing",
      "Yes",
      "Stay in the line"
    ],
    [
      "display:block",
      "Yes",
      "Normally no",
      "Works normally",
      "Yes",
      "Take a row"
    ],
    [
      "display:inline-block",
      "No",
      "Yes",
      "Works normally",
      "Yes",
      "Inline placement + measurable box"
    ],
    [
      "display:none",
      "—",
      "—",
      "—",
      "No",
      "Generate no layout box"
    ],
    [
      "visibility:hidden",
      "Depends on original display",
      "Depends on original display",
      "Still exists",
      "Yes",
      "Invisible, but space remains"
    ],
    [
      "display:flex",
      "Container behaves as flex container",
      "Controls children using Flexbox",
      "Works normally",
      "Yes",
      "One-dimensional layout system"
    ],
    [
      "display:grid",
      "Container behaves as grid container",
      "Controls children using Grid",
      "Works normally",
      "Yes",
      "Two-dimensional layout system"
    ]
  ],
  "backgroundSections": [
    {
      "title": "1. What does the CSS background system do?",
      "desc": "Backgrounds are painted behind an element's content. A background can be a color, one or more images, one or more gradients, or a combination of these.",
      "code": ""
    },
    {
      "title": "2. background-color",
      "desc": "Sets a solid color behind the element's content and behind any background images or gradients.",
      "code": "<div class=\"box\">\n  Background Color\n</div>"
    },
    {
      "title": "3. background-image and gradients",
      "desc": "background-image accepts actual images through url() and generated images such as linear-gradient() and radial-gradient().",
      "code": "<div class=\"hero\">\n  Linear Gradient\n</div>"
    },
    {
      "title": "4. background-repeat",
      "desc": "Controls whether a background image repeats when it is smaller than the background painting area.",
      "code": "<div class=\"pattern\"></div>"
    },
    {
      "title": "5. background-position",
      "desc": "Sets the starting position of a background image inside its positioning area.",
      "code": "<div class=\"box\"></div>"
    },
    {
      "title": "6. background-size: cover vs contain",
      "desc": "Controls the rendered size of background images.",
      "code": "<div class=\"cover\">cover</div>\n<div class=\"contain\">contain</div>"
    },
    {
      "title": "7. background-origin",
      "desc": "Determines which box is used as the positioning area for a background image.",
      "code": "<div class=\"border-origin\">border-box</div>\n<div class=\"padding-origin\">padding-box</div>\n<div class=\"content-origin\">content-box</div>"
    },
    {
      "title": "8. background-clip",
      "desc": "Determines how far the background painting extends through the border, padding, and content areas.",
      "code": "<div class=\"border-clip\">border-box</div>\n<div class=\"padding-clip\">padding-box</div>\n<div class=\"content-clip\">content-box</div>"
    },
    {
      "title": "9. background-attachment",
      "desc": "Controls whether the background scrolls with the element/page or behaves as a fixed background relative to a scrolling context.",
      "code": "<div class=\"scroll-box\">\n  Scroll this area...\n</div>"
    },
    {
      "title": "10. Multiple background layers",
      "desc": "Multiple images/gradients are separated by commas. The first layer is the topmost layer.",
      "code": ""
    },
    {
      "title": "11. Interactive Multiple-Background Playground",
      "desc": "Every change updates the CSS code and rendered output immediately. The three background layers remain visible conceptually and in code at the same time.",
      "code": "<section class=\"hero\">\n  <span>CSS Background</span>\n  <h1>Layered Background</h1>\n  <p>Multiple backgrounds can create depth without extra HTML elements.</p>\n</section>"
    },
    {
      "title": "12. background shorthand property",
      "desc": "The shorthand can combine several longhand properties into a compact declaration.",
      "code": "background:\n  <background-color>\n  <background-image>\n  <background-position> / <background-size>\n  <background-repeat>\n  <background-attachment>\n  <background-origin>\n  <background-clip>;"
    },
    {
      "title": "13. Key observations",
      "desc": "",
      "code": ""
    }
  ],
  "combinatorsCode": "<article>\n  <p>Direct child paragraph</p>\n  <div><p>Nested paragraph</p></div>\n  <p> another p </p>\n</article>\n<p> from + combinator </p>\n\n<style>\n\narticle p{\n  color:#3157d5;      /* descendant */\n}\n\narticle + p{\n  font-weight:bold;\ncolor:#a147d8   /* direct child */\n}\n</style>",
  "mcqs": [
    {
      "q": "Which is the correct CSS syntax?",
      "options": [
        "h1 = {color:red}",
        "h1 { color: red; }",
        "h1: color = red;",
        "{h1 color:red}"
      ],
      "answer": 1,
      "exp": "A CSS rule uses a selector followed by declarations inside curly braces. Each declaration uses property:value syntax, such as color:red;",
      "topic": "Syntax"
    },
    {
      "q": "In `p { color: blue; }`, what is `color`?",
      "options": [
        "Selector",
        "Value",
        "Property",
        "Element"
      ],
      "answer": 2,
      "exp": "`p` is the selector, `color` is the property, and `blue` is the value.",
      "topic": "Syntax"
    },
    {
      "q": "Which CSS method is most suitable when the same style is required on several webpages?",
      "options": [
        "Inline CSS",
        "Internal CSS",
        "External CSS",
        "Attribute CSS"
      ],
      "answer": 2,
      "exp": "External CSS stores rules in a separate stylesheet that can be linked from many HTML pages, making reuse and maintenance easier.",
      "topic": "CSS Types"
    },
    {
      "q": "Which symbol is used for a class selector?",
      "options": [
        "#",
        ".",
        "*",
        "@"
      ],
      "answer": 1,
      "exp": "A class selector starts with a dot, for example `.card { ... }`.",
      "topic": "Selectors"
    },
    {
      "q": "Which symbol is used for an ID selector?",
      "options": [
        ".",
        "#",
        ":",
        ">"
      ],
      "answer": 1,
      "exp": "An ID selector starts with `#`, for example `#header { ... }`.",
      "topic": "Selectors"
    },
    {
      "q": "Which selector selects every HTML element?",
      "options": [
        "all",
        "#",
        "*",
        "."
      ],
      "answer": 2,
      "exp": "The universal selector `*` matches all elements.",
      "topic": "Selectors"
    },
    {
      "q": "Given `p{color:blue}`, `.note{color:green}`, `#message{color:red}` and `<p class=\"note\" id=\"message\">Hello</p>`, what color normally appears?",
      "options": [
        "Blue",
        "Green",
        "Red",
        "Black"
      ],
      "answer": 2,
      "exp": "The ID selector `#message` has higher specificity than the class selector and element selector, so red wins.",
      "topic": "Specificity"
    },
    {
      "q": "Which concept determines which competing CSS rule has higher priority?",
      "options": [
        "Animation",
        "Specificity",
        "Padding",
        "Overflow"
      ],
      "answer": 1,
      "exp": "Specificity is part of the cascade and helps decide which selector wins when multiple rules target the same element.",
      "topic": "Specificity"
    },
    {
      "q": "Which property normally inherits from a parent element?",
      "options": [
        "margin",
        "border",
        "color",
        "width"
      ],
      "answer": 2,
      "exp": "Text-related properties such as `color` commonly inherit. Box properties such as margin, border, and width generally do not.",
      "topic": "Inheritance"
    },
    {
      "q": "What does the selector `div p` mean?",
      "options": [
        "All div elements after a p",
        "Every p located anywhere inside a div",
        "Only direct child paragraphs",
        "Only the first paragraph"
      ],
      "answer": 1,
      "exp": "A space is the descendant combinator. It selects matching descendants at any nesting depth.",
      "topic": "Combinators"
    },
    {
      "q": "What does `div > p` select?",
      "options": [
        "Every paragraph on the webpage",
        "Every descendant paragraph",
        "Only paragraphs that are direct children of the div",
        "The first div"
      ],
      "answer": 2,
      "exp": "`>` is the child combinator and matches only direct children.",
      "topic": "Combinators"
    },
    {
      "q": "What does `h2 + p` select?",
      "options": [
        "Every paragraph inside h2",
        "Every paragraph after h2",
        "The immediately following sibling paragraph",
        "The parent paragraph"
      ],
      "answer": 2,
      "exp": "`+` is the adjacent sibling combinator. It selects the first matching sibling immediately after the first element.",
      "topic": "Combinators"
    },
    {
      "q": "What does `input[type=\"email\"]` target?",
      "options": [
        "Every input",
        "Inputs having type=\"email\"",
        "Elements having class email",
        "Email links"
      ],
      "answer": 1,
      "exp": "This is an attribute selector. It matches input elements whose `type` attribute is exactly `email`.",
      "topic": "Attribute Selectors"
    },
    {
      "q": "Which is a pseudo-class?",
      "options": [
        "::before",
        "::first-letter",
        ":hover",
        "::after"
      ],
      "answer": 2,
      "exp": "Pseudo-classes use one colon and represent states or structural conditions, such as `:hover` and `:focus`.",
      "topic": "Pseudo"
    },
    {
      "q": "Which is a pseudo-element?",
      "options": [
        ":hover",
        ":focus",
        ":nth-child()",
        "::first-letter"
      ],
      "answer": 3,
      "exp": "Pseudo-elements use double colons and target a sub-part or generated part of an element, such as `::first-letter`.",
      "topic": "Pseudo"
    },
    {
      "q": "What happens with `button:hover { background-color:red; }`?",
      "options": [
        "Button permanently becomes red",
        "Button becomes red while hovered",
        "Button disappears",
        "Button becomes red only after clicking"
      ],
      "answer": 1,
      "exp": "`:hover` applies while the pointing device is positioned over the element.",
      "topic": "Pseudo"
    },
    {
      "q": "Which color format explicitly includes an alpha/transparency value?",
      "options": [
        "rgb()",
        "HEX only",
        "rgba()",
        "Named color only"
      ],
      "answer": 2,
      "exp": "`rgba()` contains red, green, blue, and alpha. Alpha controls opacity.",
      "topic": "Colors"
    },
    {
      "q": "In `rgba(255,0,0,0.5)`, what does `0.5` represent?",
      "options": [
        "Font size",
        "Brightness",
        "Alpha/transparency",
        "Red intensity"
      ],
      "answer": 2,
      "exp": "The fourth value is alpha. `0` is fully transparent and `1` is fully opaque.",
      "topic": "Colors"
    },
    {
      "q": "In `background: linear-gradient(...), url(\"image.jpg\");`, which layer is painted on top?",
      "options": [
        "url()",
        "linear-gradient()",
        "Both are always equally visible",
        "Order does not matter"
      ],
      "answer": 1,
      "exp": "For multiple backgrounds, the first listed layer is painted on top of later layers.",
      "topic": "Background"
    },
    {
      "q": "What is the purpose of `background-size: cover;`?",
      "options": [
        "Repeat the background",
        "Hide the background",
        "Scale the background to cover the entire element",
        "Center the text"
      ],
      "answer": 2,
      "exp": "`cover` scales the background so the element is fully covered. Cropping may occur.",
      "topic": "Background"
    },
    {
      "q": "Which property controls the distance between lines of text?",
      "options": [
        "letter-spacing",
        "line-height",
        "text-transform",
        "font-style"
      ],
      "answer": 1,
      "exp": "`line-height` controls the vertical spacing between text lines.",
      "topic": "Text"
    },
    {
      "q": "Which property converts text visually to uppercase?",
      "options": [
        "font-transform",
        "text-case",
        "text-transform",
        "font-style"
      ],
      "answer": 2,
      "exp": "`text-transform: uppercase;` changes the visual casing without changing the original HTML text.",
      "topic": "Text"
    },
    {
      "q": "Which declaration creates rounded corners?",
      "options": [
        "border-style: round;",
        "border-radius: 10px;",
        "corner: 10px;",
        "border-round: 10px;"
      ],
      "answer": 1,
      "exp": "`border-radius` rounds the element's corners.",
      "topic": "Borders"
    },
    {
      "q": "What does `box-shadow` primarily create?",
      "options": [
        "Space outside an element",
        "A shadow around an element",
        "A border only",
        "Text alignment"
      ],
      "answer": 1,
      "exp": "`box-shadow` paints a shadow around or inside an element without changing the box model size.",
      "topic": "Borders"
    },
    {
      "q": "Which box-model component is immediately outside the content?",
      "options": [
        "Margin",
        "Border",
        "Padding",
        "Shadow"
      ],
      "answer": 2,
      "exp": "From inside to outside: content → padding → border → margin.",
      "topic": "Box Model"
    },
    {
      "q": "Which is the correct box-model order from inside to outside?",
      "options": [
        "Content → Margin → Border → Padding",
        "Content → Padding → Border → Margin",
        "Margin → Content → Padding → Border",
        "Content → Border → Margin → Padding"
      ],
      "answer": 1,
      "exp": "Padding surrounds content, border surrounds padding, and margin is outside the border.",
      "topic": "Box Model"
    },
    {
      "q": "For `width:200px; padding:20px; border:5px solid; box-sizing:content-box;`, what is the total outer width excluding margin?",
      "options": [
        "200px",
        "220px",
        "240px",
        "250px"
      ],
      "answer": 3,
      "exp": "Total = 200 + 20 + 20 + 5 + 5 = 250px.",
      "topic": "Box Sizing"
    },
    {
      "q": "With `box-sizing:border-box; width:200px;`, the declared 200px includes what?",
      "options": [
        "Content only",
        "Content + padding only",
        "Content + padding + border",
        "Margin also"
      ],
      "answer": 2,
      "exp": "In border-box, width includes content, padding, and border. Margin remains outside.",
      "topic": "Box Sizing"
    },
    {
      "q": "Which global rule is commonly used to make sizing calculations easier?",
      "options": [
        "*{display:block;}",
        "*{box-sizing:border-box;}",
        "*{margin:auto;}",
        "*{width:100%;}"
      ],
      "answer": 1,
      "exp": "Using `box-sizing:border-box` globally makes declared width include padding and border.",
      "topic": "Box Sizing"
    },
    {
      "q": "What does `max-width:600px;` mean?",
      "options": [
        "Width must always be 600px",
        "Element cannot become wider than 600px",
        "Element cannot become smaller than 600px",
        "Height becomes 600px"
      ],
      "answer": 1,
      "exp": "`max-width` sets an upper bound. The element can still be narrower.",
      "topic": "Sizing"
    },
    {
      "q": "Which display value normally keeps elements on the same line when space is available?",
      "options": [
        "block",
        "inline",
        "none",
        "grid"
      ],
      "answer": 1,
      "exp": "Inline elements participate in line layout and normally stay beside surrounding inline content.",
      "topic": "Display"
    },
    {
      "q": "Which display value normally starts the element on a new line?",
      "options": [
        "inline",
        "none",
        "block",
        "hidden"
      ],
      "answer": 2,
      "exp": "A block-level box normally starts on a new line and takes available width.",
      "topic": "Display"
    },
    {
      "q": "Which combines inline placement with normal width and height control?",
      "options": [
        "display:inline",
        "display:block",
        "display:inline-block",
        "visibility:hidden"
      ],
      "answer": 2,
      "exp": "`inline-block` stays inline externally but behaves like a measurable box.",
      "topic": "Display"
    },
    {
      "q": "What happens with `display:none;`?",
      "options": [
        "Element becomes transparent but keeps space",
        "Element is removed from layout",
        "Element moves to another line",
        "Element becomes inline"
      ],
      "answer": 1,
      "exp": "`display:none` generates no layout box, so the element and its space disappear.",
      "topic": "Display"
    },
    {
      "q": "What happens with `visibility:hidden;`?",
      "options": [
        "Element and its space both disappear",
        "Element is removed from layout",
        "Element becomes invisible but its layout space remains",
        "Element becomes display:block"
      ],
      "answer": 2,
      "exp": "`visibility:hidden` hides rendering but keeps the element's layout space.",
      "topic": "Visibility"
    },
    {
      "q": "Scenario: A horizontal navigation needs links to sit beside each other, but each link must have width:120px and height:40px. Which display value is the best match among the concepts covered?",
      "options": [
        "inline",
        "block",
        "inline-block",
        "none"
      ],
      "answer": 2,
      "exp": "`inline-block` allows items to remain side-by-side while respecting explicit width and height.",
      "topic": "Scenario"
    },
    {
      "q": "Scenario: A notification is dismissed and the content below it should immediately move upward into the freed space. Which rule is appropriate?",
      "options": [
        "visibility:hidden",
        "display:none",
        "opacity:0",
        "color:transparent"
      ],
      "answer": 1,
      "exp": "`display:none` removes the element from layout, so surrounding content reflows into the freed space.",
      "topic": "Scenario"
    },
    {
      "q": "Scenario: A hero section uses a photo and white heading text. The heading is difficult to read on bright parts of the image. Which technique best improves readability while keeping the photo visible?",
      "options": [
        "Remove the image",
        "Add a semi-transparent gradient layer before the image in the background list",
        "Use display:none on the image",
        "Set background-repeat:repeat"
      ],
      "answer": 1,
      "exp": "A semi-transparent gradient overlay darkens or colors the image while allowing it to remain visible underneath.",
      "topic": "Scenario"
    }
  ],
  "practiceQuestions": [
    {
      "q": "Identify the selector, property, and value in `h2 { color: navy; }`.",
      "a": "Selector: `h2`  •  Property: `color`  •  Value: `navy`",
      "exp": "A CSS rule has a selector followed by declarations. In each declaration, the property appears before the colon and the value after it.",
      "topic": "Syntax"
    },
    {
      "q": "Correct the errors in `p { color = blue; font-size 20px; background-color yellow; }`.",
      "a": "`p { color: blue; font-size: 20px; background-color: yellow; }`",
      "exp": "CSS declarations require a colon between property and value and should be separated with semicolons.",
      "topic": "Syntax"
    },
    {
      "q": "State the CSS type used by each: `<p style=\"color:red\">`, a `<style>` block in the page, and `<link rel=\"stylesheet\" href=\"style.css\">`.",
      "a": "Inline CSS; Internal CSS; External CSS.",
      "exp": "Inline CSS is written in the element's `style` attribute, internal CSS in a `<style>` element, and external CSS in a separate stylesheet linked with `<link>`.",
      "topic": "CSS Types"
    },
    {
      "q": "Write selectors for: all `<p>` elements; `id=\"header\"`; `class=\"card\"`; every HTML element.",
      "a": "`p`  •  `#header`  •  `.card`  •  `*`",
      "exp": "Element selectors use the tag name, ID selectors use `#`, class selectors use `.`, and the universal selector is `*`.",
      "topic": "Selectors"
    },
    {
      "q": "Why is a class generally preferred when the same style is required for multiple elements?",
      "a": "Because a class is reusable and can be applied to many elements, whereas an ID should normally identify one unique element.",
      "exp": "Classes are designed for reusable styling patterns. IDs are primarily unique document identifiers and also create higher specificity.",
      "topic": "Selectors"
    },
    {
      "q": "Predict the color: `p{color:blue}` and `.message{color:green}` applied to `<p class=\"message\">Welcome</p>`.",
      "a": "Green.",
      "exp": "The class selector `.message` is more specific than the element selector `p`.",
      "topic": "Specificity"
    },
    {
      "q": "Predict the final color for `p{blue}`, `.info{green}`, `#notice{red}` on `<p id=\"notice\" class=\"info\">Important</p>`.",
      "a": "Red.",
      "exp": "The ID selector `#notice` has higher specificity than the class and element selectors.",
      "topic": "Specificity"
    },
    {
      "q": "Given `section { color: purple; }` and `<section><p>Hello World</p></section>`, what color will the paragraph normally have?",
      "a": "Purple.",
      "exp": "`color` normally inherits from parent to child when the child has no overriding color rule.",
      "topic": "Inheritance"
    },
    {
      "q": "Write CSS to make all paragraphs anywhere inside a `<section>` blue.",
      "a": "`section p { color: blue; }`",
      "exp": "The space combinator selects paragraph descendants at any nesting depth inside the section.",
      "topic": "Combinators"
    },
    {
      "q": "Write CSS to select only paragraphs that are direct children of `.container`.",
      "a": "`.container > p { ... }`",
      "exp": "The child combinator `>` matches only direct children, not deeper descendants.",
      "topic": "Combinators"
    },
    {
      "q": "Write a selector to target only the first `<p>` immediately following an `<h2>`.",
      "a": "`h2 + p`",
      "exp": "The adjacent sibling combinator `+` selects the immediately following matching sibling.",
      "topic": "Combinators"
    },
    {
      "q": "Write a selector to style every paragraph occurring later after an `<h2>` as a sibling.",
      "a": "`h2 ~ p`",
      "exp": "The general sibling combinator `~` selects matching later siblings under the same parent.",
      "topic": "Combinators"
    },
    {
      "q": "Write CSS to give a blue border only to `<input type=\"email\">` without a class or ID.",
      "a": "`input[type=\"email\"] { border: 2px solid blue; }`",
      "exp": "An attribute selector can match the element based on an exact attribute value.",
      "topic": "Attribute Selectors"
    },
    {
      "q": "Write a hover rule that changes a button's background color to red.",
      "a": "`button:hover { background-color: red; }`",
      "exp": "`:hover` is a pseudo-class that applies while a pointing device is over the element.",
      "topic": "Pseudo"
    },
    {
      "q": "Write a focus rule that changes an input's border to blue when it receives focus.",
      "a": "`input:focus { border: 2px solid blue; }`",
      "exp": "`:focus` applies when the element has keyboard or pointer focus.",
      "topic": "Pseudo"
    },
    {
      "q": "Given a list of HTML, CSS, JavaScript, write CSS that styles only the second list item.",
      "a": "`li:nth-child(2) { ... }`",
      "exp": "`:nth-child(2)` matches an element that is the second child of its parent.",
      "topic": "Pseudo"
    },
    {
      "q": "Write CSS that makes the first letter of every paragraph 32px.",
      "a": "`p::first-letter { font-size: 32px; }`",
      "exp": "`::first-letter` is a pseudo-element that targets the first rendered letter of a block container.",
      "topic": "Pseudo"
    },
    {
      "q": "Add a star before `<p class=\"important\">Important Information</p>` using CSS only.",
      "a": "`.important::before { content: \"★ \"; }`",
      "exp": "`::before` generates a pseudo-element before the element's content. The `content` property provides the generated text.",
      "topic": "Pseudo"
    },
    {
      "q": "Represent red using a named color, RGB, and HEX.",
      "a": "`red`  •  `rgb(255,0,0)`  •  `#ff0000`",
      "exp": "All three notations can represent the same red color using different formats.",
      "topic": "Colors"
    },
    {
      "q": "Explain the difference between `rgb(49,87,213)` and `rgba(49,87,213,0.5)`.",
      "a": "The first is an RGB color without an explicit alpha value. The second uses the same RGB channels with 50% alpha.",
      "exp": "Alpha controls opacity. Lower alpha allows content/background layers underneath to show through.",
      "topic": "Colors"
    },
    {
      "q": "Write CSS to use `banner.jpg` as the background of `.hero`.",
      "a": "`.hero { background-image: url(\"banner.jpg\"); }`",
      "exp": "`background-image` accepts an image reference with `url(...)`.",
      "topic": "Background"
    },
    {
      "q": "Make a hero background image cover the entire hero, stay centered, and not repeat.",
      "a": "`.hero { background-size: cover; background-position: center; background-repeat: no-repeat; }`",
      "exp": "`cover` fills the element, `center` controls cropping alignment, and `no-repeat` prevents tiling.",
      "topic": "Background"
    },
    {
      "q": "Explain `background-size: cover` vs `contain`.",
      "a": "`cover` fills the element completely and may crop the image. `contain` shows the complete image and may leave empty space.",
      "exp": "The difference is whether filling the element or preserving the entire image is the priority.",
      "topic": "Background"
    },
    {
      "q": "For `background: linear-gradient(rgba(0,0,0,.6),rgba(0,0,0,.6)), url(\"hero.jpg\");`: which layer is on top, why is the JPG visible, and why does readability improve?",
      "a": "The gradient is on top. The JPG remains visible because the gradient uses alpha transparency. The darker overlay increases contrast for light text.",
      "exp": "CSS paints multiple backgrounds from first to last. Semi-transparent upper layers allow lower layers to show through.",
      "topic": "Background"
    },
    {
      "q": "Write CSS to make a paragraph blue, 20px, Arial, bold, and center-aligned.",
      "a": "`p { color: blue; font-size: 20px; font-family: Arial, sans-serif; font-weight: bold; text-align: center; }`",
      "exp": "Each declaration controls one aspect of typography or alignment.",
      "topic": "Text"
    },
    {
      "q": "What is the difference between `letter-spacing:3px` and `line-height:2`?",
      "a": "`letter-spacing` changes horizontal spacing between characters. `line-height` changes vertical spacing between text lines.",
      "exp": "They affect different dimensions of typography: character spacing vs line spacing.",
      "topic": "Text"
    },
    {
      "q": "Write CSS to display `welcome to css` visually in uppercase without changing the HTML text.",
      "a": "`text-transform: uppercase;`",
      "exp": "`text-transform` changes visual casing while leaving the source text unchanged.",
      "topic": "Text"
    },
    {
      "q": "Name the properties for italic text, bold text, underline, center alignment, font family, and letter spacing.",
      "a": "`font-style`, `font-weight`, `text-decoration`, `text-align`, `font-family`, `letter-spacing`.",
      "exp": "These are the standard CSS properties for those typography effects.",
      "topic": "Text"
    },
    {
      "q": "Create a box with a 2px solid blue border, 15px rounded corners, 20px padding, and 30px margin.",
      "a": "`.box { border:2px solid blue; border-radius:15px; padding:20px; margin:30px; }`",
      "exp": "Border defines the edge, border-radius rounds it, padding creates inner spacing, and margin creates outer spacing.",
      "topic": "Borders"
    },
    {
      "q": "What spacing is between content and border, and what spacing is outside the border?",
      "a": "Padding is between content and border. Margin is outside the border.",
      "exp": "These are two different layers of the CSS box model.",
      "topic": "Box Model"
    },
    {
      "q": "Calculate total width for `width:300px; padding:20px; border:5px solid; box-sizing:content-box;` excluding margin.",
      "a": "350px.",
      "exp": "300 + 20 + 20 + 5 + 5 = 350px.",
      "topic": "Box Sizing"
    },
    {
      "q": "Calculate final outer width for `width:300px; padding:20px; border:5px solid; box-sizing:border-box;`.",
      "a": "300px.",
      "exp": "With border-box, the declared width includes content, padding, and border.",
      "topic": "Box Sizing"
    },
    {
      "q": "For the previous border-box example, calculate the content width.",
      "a": "250px.",
      "exp": "Content width = 300 − 40px horizontal padding − 10px horizontal border = 250px.",
      "topic": "Box Sizing"
    },
    {
      "q": "Explain `width:500px` vs `max-width:500px`.",
      "a": "`width:500px` requests a 500px width. `max-width:500px` sets only an upper limit, so the element may be narrower.",
      "exp": "`max-width` is useful for responsive designs because it allows shrinking below the maximum.",
      "topic": "Sizing"
    },
    {
      "q": "Why is `width:100%; max-width:400px;` often more responsive than only `width:400px;`?",
      "a": "It can shrink with a narrow container but will not grow beyond 400px.",
      "exp": "The percentage provides flexibility while max-width provides an upper bound.",
      "topic": "Sizing"
    },
    {
      "q": "What is the purpose of `min-height:200px;`?",
      "a": "It prevents the element from becoming shorter than 200px, while still allowing it to grow taller if content requires.",
      "exp": "Minimum constraints provide a lower bound rather than forcing one exact height.",
      "topic": "Sizing"
    },
    {
      "q": "Given three spans with `display:inline`, will A, B, and C normally appear vertically or on the same line? Explain.",
      "a": "They normally appear on the same line when space is available.",
      "exp": "Inline elements participate in line layout and do not normally force a new line.",
      "topic": "Display"
    },
    {
      "q": "If the spans are changed to `display:block`, how does the layout change?",
      "a": "Each span normally starts on a new line and occupies its own block row.",
      "exp": "Block boxes participate in block layout rather than inline line layout.",
      "topic": "Display"
    },
    {
      "q": "Why may `width:200px; height:80px;` not behave as expected on `display:inline`?",
      "a": "Normal inline boxes do not use explicit width and height like block or inline-block boxes.",
      "exp": "Inline formatting is primarily content-driven. Use inline-block when explicit box dimensions are needed while remaining inline.",
      "topic": "Display"
    },
    {
      "q": "Which value should be used when boxes must stay next to each other and still have defined width and height: inline, block, or inline-block?",
      "a": "`inline-block`.",
      "exp": "It combines inline placement with box-like sizing.",
      "topic": "Display"
    },
    {
      "q": "For `visibility:hidden`, does space remain for the hidden element?",
      "a": "Yes.",
      "exp": "The element is visually hidden but still participates in layout.",
      "topic": "Visibility"
    },
    {
      "q": "For `display:none`, does space remain for the hidden element?",
      "a": "No.",
      "exp": "The element generates no layout box, so its space disappears.",
      "topic": "Visibility"
    },
    {
      "q": "Find and correct the error: `.title { color = red; }`.",
      "a": "`.title { color: red; }`",
      "exp": "CSS declarations use a colon, not an equals sign.",
      "topic": "Debugging"
    },
    {
      "q": "Find the syntax problem: `#card { background-color: blue color: white; }`.",
      "a": "A semicolon is missing after `blue`: `#card { background-color: blue; color: white; }`.",
      "exp": "Declarations inside the same rule must be separated.",
      "topic": "Debugging"
    },
    {
      "q": "Why does `<p class=\"notice\">Important</p>` not match `#notice { color:red; }`? Correct it.",
      "a": "Because `#notice` targets an ID, not a class. Use `.notice { color:red; }` or change the HTML to `id=\"notice\"`.",
      "exp": "Class selectors and ID selectors use different symbols and match different attributes.",
      "topic": "Debugging"
    },
    {
      "q": "Why is `<span class=\"hidden\">Secret</span>` still visible if the CSS rule is `.hidden-by-display { display:none; }`?",
      "a": "The class names do not match. Change the HTML class or change the selector to `.hidden`.",
      "exp": "A CSS selector only applies when it actually matches the element.",
      "topic": "Debugging"
    },
    {
      "q": "A developer expects a box with `width:200px; padding:20px; border:5px` to remain exactly 200px wide. What should be added?",
      "a": "`box-sizing: border-box;`",
      "exp": "Border-box includes padding and border inside the declared width.",
      "topic": "Box Sizing"
    },
    {
      "q": "A navigation has links that must stay horizontal and have width:120px, height:40px, and padding. Which display value is suitable among the covered values?",
      "a": "`display:inline-block;`",
      "exp": "Inline-block allows horizontal placement while accepting explicit width, height, and padding.",
      "topic": "Scenario"
    },
    {
      "q": "A notification should disappear and surrounding elements should move into the freed space. Use `visibility:hidden` or `display:none`?",
      "a": "`display:none`.",
      "exp": "It removes the element from layout. `visibility:hidden` would preserve the original space.",
      "topic": "Scenario"
    },
    {
      "q": "An element must become invisible but the page layout must not move. Which should be used?",
      "a": "`visibility:hidden`.",
      "exp": "The element stays in layout while its visual rendering is hidden.",
      "topic": "Scenario"
    },
    {
      "q": "Write CSS for a responsive profile card that uses all available width on small screens, never exceeds 400px, has 20px padding, and predictable sizing.",
      "a": "`.card { width:100%; max-width:400px; padding:20px; box-sizing:border-box; }`",
      "exp": "The percentage lets the card shrink, max-width caps it, and border-box keeps padding inside the declared width.",
      "topic": "Sizing"
    },
    {
      "q": "Write CSS for a hero with `hero.jpg`, full coverage, centered image, no repeat, semi-transparent dark overlay, and centered white heading.",
      "a": ".hero { background: linear-gradient(rgba(0,0,0,.55),rgba(0,0,0,.55)), url(\"hero.jpg\"); background-size:cover; background-position:center; background-repeat:no-repeat; color:white; text-align:center; }",
      "exp": "The gradient is the top layer and uses transparency so the image remains visible while text contrast improves.",
      "topic": "Background"
    },
    {
      "q": "Predict the final color for `p{black}`, `.message{blue}`, `section .message{green}`, `#main-message{red}` applied to `<section><p class=\"message\" id=\"main-message\">CSS Practice</p></section>`.",
      "a": "Red.",
      "exp": "The ID selector `#main-message` has the highest specificity among the listed selectors.",
      "topic": "Specificity"
    },
    {
      "q": "Given `<div><p>A</p><section><p>B</p></section><p>C</p></div>`, which paragraphs match `div p` and which match `div > p`?",
      "a": "`div p` matches A, B, and C. `div > p` matches only A and C.",
      "exp": "The descendant selector reaches any depth; the child selector only matches direct children.",
      "topic": "Combinators"
    },
    {
      "q": "For `.card { width:320px; padding:25px; border:5px solid; margin:20px; box-sizing:content-box; }`, calculate content width, width including padding, width including border, and total horizontal space including margin.",
      "a": "Content = 320px; with padding = 370px; with border = 380px; including left/right margin = 420px.",
      "exp": "Add both horizontal sides at each layer: +50 padding, +10 border, +40 margin.",
      "topic": "Box Model"
    },
    {
      "q": "Change only one declaration so `.box { display:inline; width:150px; height:80px; }` stays on the same line and respects width/height.",
      "a": "Change `display:inline` to `display:inline-block`.",
      "exp": "Inline-block preserves inline placement while enabling normal box sizing.",
      "topic": "Display"
    },
    {
      "q": "Why does `visibility:hidden` create an apparent blank area while `display:none` does not?",
      "a": "`visibility:hidden` keeps the element's layout box; `display:none` removes the layout box entirely.",
      "exp": "The difference is participation in layout, not just visual visibility.",
      "topic": "Visibility"
    },
    {
      "q": "Scenario: A product card title uses a very long word and the design requires the card width to shrink on small screens but never exceed 360px. Which width constraints would you apply?",
      "a": "Use `width:100%; max-width:360px;` and usually `box-sizing:border-box;`.",
      "exp": "The percentage lets the card respond to smaller containers while the maximum prevents overgrowth. Border-box keeps padding and borders within predictable width.",
      "topic": "Scenario"
    },
    {
      "q": "Scenario: Three badges need to remain in one line when space allows, each exactly 110px wide and 36px high. What display value and basic sizing would you use?",
      "a": "`.badge { display:inline-block; width:110px; height:36px; }`",
      "exp": "Inline-block is designed for inline placement combined with measurable box dimensions.",
      "topic": "Scenario"
    },
    {
      "q": "Scenario: A hero photo contains a person's face near the top. With `background-size:cover`, the face is getting cropped on shorter screens. Which property should you adjust first?",
      "a": "Adjust `background-position`, for example `background-position:center top;`.",
      "exp": "With cover, cropping is expected. Background-position controls which area of the image is prioritized within the crop.",
      "topic": "Scenario"
    }
  ]
};
