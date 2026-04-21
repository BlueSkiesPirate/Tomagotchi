// This file is saved as our Content.js
//here is where we set the styles we want for the tab item
import image from "../assets/tomagotchi.png";

export default window.onload =() =>{


const list = document.querySelector('ul');

const div = document.createElement('div');

const img = chrome.runtime.getURL(image);


div.innerHTML = `<li id="context_external_tool_69910_menu_item" data-tool-id="commons-69910" class="globalNavExternalTool menu-item ic-app-header__menu-list-item">
      <a class="ic-app-header__menu-list-link" >
          <img src="${img}" class="ic-icon-svg ic-icon-svg--lti menu-item__icon"  viewBox="0 0 64 64"/>
        <div class="menu-item__text">
          Tomigatchi
        </div>
      </a>
    </li>`
div.addEventListener("click", () =>{
  chrome.runtime.sendMessage({ type: "OPEN_TAB" });
})

list?.appendChild(div);

}


//<li id="context_external_tool_69910_menu_item" data-tool-id="commons-69910" class="globalNavExternalTool menu-item ic-app-header__menu-list-item">
//       <a class="ic-app-header__menu-list-link" href="/accounts/10/external_tools/69910?launch_type=global_navigation&amp;toolId=commons-69910" target="">
//           <svg version="1.1" class="ic-icon-svg ic-icon-svg--lti menu-item__icon" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 64 64">
//             <path d="M9.4 32c0-7.8 6.5-14.3 14.4-14.3h11.7v-9.4h-11.8c-13.1 0-23.7 10.6-23.7 23.7s10.7 23.7 23.7 23.7h11.7v-9.4h-11.7c-7.9 0-14.3-6.5-14.3-14.3z m54.6 0l-19.1-17v11.3h-20.2c-3.1 0-5.6 2.5-5.6 5.6s2.5 5.6 5.6 5.7h20.2v11.2l19.1-16.8z"></path>
//           </svg>
//         <div class="menu-item__text">
//           Commons
//         </div>
//       </a>
//     </li>

