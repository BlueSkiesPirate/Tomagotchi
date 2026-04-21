
// const openMyPage = () => {
//   chrome.tabs.create({
//     url: chrome.runtime.getURL("page.html")
//   });
// };

//Message receiver
chrome.runtime.onMessage.addListener((message) => {//sender, sendResponse
  if (message.type === "OPEN_TAB") {
    chrome.tabs.create({
    //   url: "https://google.com"
    url: chrome.runtime.getURL("index.html")
    });
  }
});



const handleOnPageClick = (info:any, tab:any) =>{
    console.log("context Info:", info)
    console.log("context Tab:", tab)
}

const handleOnSelectionClick = (info:any, tab:any) =>{
    console.log("context Info:", info)
    console.log("context Tab:", tab)
}

// chrome wasn't being detected, and in order for it to work I had to go to the tsconfig.app.json file
// and add "chrome" under "types", on the "compilerOptions".
export default chrome.runtime.onInstalled.addListener(() => {
    console.log("Background Service Worker - Working");

    chrome.contextMenus.create({
        id:"some-id-page",
        title: "New menu Option - PAGE",
        contexts: ["page"]
    })
    chrome.contextMenus.create({
        id:"some-id-selection",
        title: "New menu Option - SELECTION",
        contexts: ["selection"]
    });

    chrome.contextMenus.onClicked.addListener((info, tab) =>{
        const {menuItemId} = info;

        if(menuItemId === "some-id-page") handleOnPageClick(info,tab);
        if(menuItemId === "some-id-selection") handleOnSelectionClick(info,tab);
    })
});


chrome.commands.onCommand.addListener((command) =>{
    if(command === 'open_side_panel'){
        chrome.windows.getCurrent((w) =>{
            chrome.sidePanel.open({windowId: w.id!});
            console.log("Command/Ctrl +H triggered!!!");
        })
    }
})