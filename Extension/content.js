//This is the logic. Rn testing on buttons, but will just make it a pop up to a new page later on

console.log('Page/content js is being accessed')
// Step 1 — Get or create userId
chrome.storage.local.get("userId", (result) => {
  let userId = result.userId;

  //If want to save for a user
  if (!userId) {
    userId = crypto.randomUUID();
    chrome.storage.local.set({ userId });
  }

  //Button for going into the local html page
  const htmlBtn = document.createElement("button");
  htmlBtn.textContent = "OPEN_TAB";
  //Opening index.html
  htmlBtn.addEventListener("click", () => {
    window.open("http://localhost:3000/index.html", "_blank") //Uses window.open due to my setup
  });


  //Needs z index since its getting overlapped
  htmlBtn.style.cssText = `
  position: fixed;
  cursor: pointer;
  font-size: 20px;
  bottom: 20px; right: 20px;
  background: #2196F3;
  color: white;
  padding: 20px 30px;
  border: none;
  border-radius: 6px;
  z-index: 999; 
  `;

  document.body.appendChild(htmlBtn);
  
});