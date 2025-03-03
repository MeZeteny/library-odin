const myLibrary = [];

function Book(title, author, pages, read) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.info = function() {
      let s = " ";
      this.read = read ? "read" : "not yet read";
      s += this.title + " by " + this.author + ", " + this.pages + " pages, " + this.read;
      return s;
    }
  }

  
  function addBookToLibrary(title, author, pages, read) {
    myLibrary.push(new Book(title, author, pages, read));
  }

  const container = document.querySelector(".container");
  const bookTitle = document.querySelector(".title");
  const author = document.querySelector(".author");

  document.addEventListener("DOMContentLoaded", () => {
    addBookToLibrary("The bobbit", "JK Token", "3", true);
  });

  
  
  
  