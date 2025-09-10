const htmlCode = document.getElementById('htmlCode');
const cssCode = document.getElementById('cssCode');
const jsCode = document.getElementById('jsCode');
const preview = document.getElementById('preview');

// Run code
function runCode() {
  const html = htmlCode.value;
  const css = "<style>" + cssCode.value + "</style>";
  const js = "<script>" + jsCode.value + "<\/script>";
  preview.contentDocument.body.innerHTML = html + css + js;
}

// Clear code
function clearCode() {
  htmlCode.value = '';
  cssCode.value = '';
  jsCode.value = '';
  preview.contentDocument.body.innerHTML = '';
}

// Live preview while typing (optional)
[htmlCode, cssCode, jsCode].forEach(editor => {
  editor.addEventListener('input', runCode);
});
