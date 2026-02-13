const sitesBloqueados = [
    "instagram.com",
    "youtube.com"
];

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
    if (changeInfo.status === "complete" && tab.url) {
        for (let site of sitesBloqueados) {
            if (tab.url.includes(site)) {
                console.log("Fechando site:", tab.url);
                chrome.tabs.remove(tabId);
            }
        }
    }
});
