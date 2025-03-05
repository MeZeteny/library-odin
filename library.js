const myLibrary = [];

function Book(title, author, pages, read) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.info = function() {
      return `${this.title} by ${this.author}, ${this.pages} pages, ${this.read ? "read" : "not yet read"}`;
    };
  }

  
function addBookToLibrary(title, author, pages, read) {
  myLibrary.push(new Book(title, author, pages, read));
}


let i = 0;

  
function displayBook(i) {

  const container = document.querySelector(".container");

  let currentBook = myLibrary[i];

  const newBook = document.createElement("div");
  container.appendChild(newBook);
  newBook.setAttribute("class", "card");

  const author = document.createElement("div");
  newBook.appendChild(author);
  author.setAttribute("class", "author");

  const bookTitle = document.createElement("div");
  newBook.appendChild(bookTitle);
  bookTitle.setAttribute("class", "title");


  author.textContent = currentBook.author;
  bookTitle.textContent = currentBook.title;
}

  
  
  document.addEventListener("DOMContentLoaded", () => {
    
    const addBtn = document.querySelector(".add");
    addBtn.addEventListener("click", () => {
      addBookToLibrary("The bobbit", "JK Token", "3", true);
      console.log(myLibrary);
      console.log("Im pressed");
      displayBook(i);
      i++;
    });
  });

  
  
  
  