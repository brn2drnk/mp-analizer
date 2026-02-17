// function show_analyze()
// {
//     const div = document.createElement("div");
//     div.classList.add("analyze-block")
//     document.body.appendChild(div);
// }
// chrome.action.onClicked.addListener((tab) => {
//   if (!tab.url.includes('chrome://')) {
//     chrome.scripting.executeScript({
//       target: { tabId: tab.id },
//       func: show_analyze
//     });
//   }
//   alert("Done!");
// });