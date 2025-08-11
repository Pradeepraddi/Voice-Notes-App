let SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = new SpeechRecognition();
recognition.continuous = true;
recognition.interimResults = true;

let noteTextArea = document.getElementById("noteText");
let notesList = document.getElementById("notesList");
let content = '';

//load for saved notes
function loadNotes(){
  notesList.innerHTML = '';
  let notes = JSON.parse(localStorage.getItem('notes') || '[]');
  notes.forEach((note, index) => {
    let div = document.createElement('div');
    div.classList.add('note');
    div.innerHTML = `<p>${note}</p>
                     <button onclick="deleteNote(${index})">Delete</button>`;
    notesList.appendChild(div);                 
  });
}
// save note to localStorage
function saveNote() {
  let notes = JSON.parse(localStorage.getItem('notes') || '[]');
  
  if(noteTextArea.value.trim() != ''){
    notes.push(noteTextArea.value);
    localStorage.setItem('notes',JSON.stringify(notes));
    noteTextArea.value = '';
    loadNotes();
  }
}
//delete note//
function deleteNote(index){
  let notes = JSON.parse(localStorage.getItem('notes') || '[]');
  notes.splice(index, 1);
  localStorage.setItem('notes', JSON.stringify(notes));
  loadNotes();
}

//Speech recognition events//
recognition.onresult = function(event) {
  let interim = '';
  for(let i=event.resultIndex; i < event.results.length; i++){
    let transcript = event.results[i][0].transcript;
    if(event.results[i].isFinal){
      content += transcript + ' ';
    }else{
      interim +=transcript;
    }
  }
  noteTextArea.value = content + interim;
};

recognition.onstart = function(){
  console.log("voice recogition started!..");
};
recognition.onerror = function(event){
  console.log("error occured in recognition: " + event.error)
};

//buttons//
document.getElementById("startbtn").addEventListener("click", function(){
  content = '';
  recognition.start();
});
document.getElementById("stopbtn").addEventListener("click", function(){
  recognition.stop();
});
document.getElementById("savebtn").addEventListener("click", saveNote);
loadNotes();
