const copyBtn = document.getElementById("copy-cfg");
const cfgBlock = document.getElementById("cfg-block");
const status = document.getElementById("copy-status");

copyBtn?.addEventListener("click", async () => {
  const text = cfgBlock?.innerText?.trim() ?? "";
  try {
    await navigator.clipboard.writeText(text);
    if (status) {
      status.hidden = false;
      status.textContent = "已复制到剪贴板。";
    }
  } catch {
    if (status) {
      status.hidden = false;
      status.textContent = "复制失败，请手动选中配置文本。";
    }
  }
});
