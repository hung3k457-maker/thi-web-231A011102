const MSSV = "231A011102";

/* ======================================================
   BÀI 01 - TODO MATRIX
====================================================== */
const taskKey = "tasks_" + MSSV;
let tasks = JSON.parse(localStorage.getItem(taskKey)) || [];

function renderTasks() {
  for (let i=1;i<=4;i++){
    const cell = document.getElementById("cell"+i);
    if(!cell) continue;
    cell.innerHTML = cell.dataset.title || "";
  }
  tasks.forEach(t=>{
    const div = document.createElement("div");
    div.textContent = t.name;
    // logic chống AI
    if(t.name.length>10){
      if(parseInt(MSSV[MSSV.length-1])%2===0) div.style.color="red";
      else div.style.color="blue";
    }
    const parent = document.getElementById("cell"+t.priority);
    if(parent) parent.appendChild(div);
  });
}

const addTaskBtn = document.getElementById("addTaskBtn");
if(addTaskBtn){
  addTaskBtn.addEventListener("click",()=>{
    const name = document.getElementById("taskName").value.trim();
    const priority = document.getElementById("taskPriority").value;
    if(!name) return;
    tasks.push({name, priority});
    localStorage.setItem(taskKey, JSON.stringify(tasks));
    renderTasks();
    document.getElementById("taskName").value="";
  });
}

renderTasks();


/* ======================================================
   BÀI 02 - GAME ĐOÁN SỐ
====================================================== */
let target = Math.floor(Math.random()*100)+1;
let count = 0;

const guessInput = document.getElementById("guessInput");
const guessBtn = document.getElementById("guessBtn");
const guessMessage = document.getElementById("guessMessage");
const guessCount = document.getElementById("guessCount");

if(guessBtn){
  guessBtn.addEventListener("click",()=>{
    const val = parseInt(guessInput.value);
    if(isNaN(val)) return;
    count++;
    if(val>target) guessMessage.textContent="Quá cao!";
    else if(val<target) guessMessage.textContent="Quá thấp!";
    else{
      guessMessage.textContent="Chính xác! 🎉";
      // Confetti đơn giản
      const confetti = document.getElementById("confetti");
      confetti.innerHTML="🎊🎉🎊";
    }
    if(guessCount) guessCount.textContent="Số lần thử: "+count;
  });
}

/* ======================================================
   BÀI 03 - CHAT BOX
====================================================== */
const chatKey = "chat_" + MSSV;
let chatMessages = JSON.parse(localStorage.getItem(chatKey)) || [];

const sendBtn = document.getElementById("sendBtn");
const msgInput = document.getElementById("msgInput");
const chatBox = document.getElementById("chatBox");

function renderChat() {
  if (!chatBox) return;
  chatBox.innerHTML = "";
  chatMessages.forEach(msg=>{
    const div = document.createElement("div");
    div.className = "chat-message "+(msg.type==="user"?"user-msg":"bot-msg");
    div.innerHTML=`<strong>${msg.type==='user'?'Bạn':'Bot'}:</strong> ${escapeHTML(msg.text)}<br><small>${msg.time}</small>`;
    chatBox.appendChild(div);
  });
  chatBox.scrollTop = chatBox.scrollHeight;
}

function escapeHTML(text){
  const div = document.createElement('div');
  div.appendChild(document.createTextNode(text));
  return div.innerHTML;
}

if(sendBtn){
  sendBtn.addEventListener("click",()=>{
    const input = msgInput.value.trim();
    if(!input) return;
    const time = new Date().toLocaleTimeString();
    chatMessages.push({type:"user", text: input, time});
    renderChat();
    localStorage.setItem(chatKey, JSON.stringify(chatMessages));
    msgInput.value="";
    setTimeout(()=>{
      const botTime = new Date().toLocaleTimeString();
      const botReply = "Bot trả lời: "+input.split("").reverse().join("");
      chatMessages.push({type:"bot", text:botReply, time:botTime});
      renderChat();
      localStorage.setItem(chatKey, JSON.stringify(chatMessages));
    },2000);
  });
}

if(msgInput){
  msgInput.addEventListener("keypress",(e)=>{
    if(e.key==="Enter") sendBtn.click();
  });
}

renderChat();
