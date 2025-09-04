const open = document.querySelector(".add-book");
const close = document.querySelector(".close");
const modal = document.querySelector(".modal-container");
const card = document.getElementById("card");
const formAddbtn = document.querySelector(".add-btn");
const form = document.querySelector(".modal-form")
open.addEventListener("click", () => {
    modal.classList.add("show-modal");
})

close.addEventListener("click", () => {
    modal.classList.remove("show-modal");
})

window.addEventListener("click", (e) => {
    e.target == modal ? modal.classList.remove("show-modal") : false;
})

// The book object constructor

const myLibrary = [];

function Book(author, title, pages, notes, hasread) {

    this.author = author;
    this.title = title;
    this.pages = pages;
    this.notes = notes;
    this.hasread = hasread;
    // this.id = id;
}

function addBookToLibrary() {
    // take params, create a book then store it in the array
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const author = document.querySelector("#Author").value;
        const title = document.querySelector("#title").value;
        const pages = document.querySelector("#pages").value;
        const notes = document.querySelector("#Notes").value;
        const hasread = document.querySelector("#hasread").checked;
        // const id = myLibrary.length + 1;
        const newBook = new Book(author, title, pages, notes, hasread);
        myLibrary.push(newBook);
        
        renderBook();
        modal.classList.remove("show-modal");
        form.reset();
    } )
  }

function renderBook() {
    card.innerHTML = "";
    myLibrary.forEach((book) => {
        const bookDiv = document.createElement('div');
        bookDiv.classList.add("card-book");
        bookDiv.textContent = book.info();
        card.appendChild(bookDiv);

        removeBook = document.createElement("button");
        removeBook.classList.add("remove-btn");
        removeBook.textContent = "Remove Book";
        bookDiv.appendChild(removeBook);

        readStatus = document.createElement("button");
        readStatus.classList.add("read-status");
        bookDiv.appendChild(readStatus);
        if (book.hasread === true) {
            readStatus.textContent = "Mark As not Read";
        } else {
            readStatus.textContent = "Mark As Read";
        }

        removeBook.addEventListener("click", () => {
            card.removeChild(bookDiv);
            card.removeChild(removeBook);
            card.removeChild(readStatus);
            const index = myLibrary.indexOf(book);
            if (index > -1) {
                myLibrary.splice(index, 1);
            }
        })
        readStatus.addEventListener("click", () => {
            
            book.hasread = !book.hasread;
            if (book.hasread === true) {
                readStatus.textContent = "Mark As not Read";
            } else {
                readStatus.textContent = "Mark As Read";
            }
            bookDiv.textContent = book.info();
            bookDiv.appendChild(removeBook);
            bookDiv.appendChild(readStatus);

            readStatus.classList.toggle("read", book.hasread);
            readStatus.classList.toggle("not-read", !book.hasread);

            bookDiv.textContent = book.info();
            bookDiv.appendChild(removeBook);
            bookDiv.appendChild(readStatus);

            readStatus.textContent = book.hasread ? "Mark as Not Read" : "Mark as Read";

        })

    })

}

Book.prototype.info = function () {
    return `
    (The Book's Title: ${this.title})--            
    (Author: ${this.author})--       
    (Number Of Pages: ${this.pages})--
    (Read Status: ${this.hasread ? "Read" : "Not Read"})--
    (Notes: ${this.notes})--
    ID: ${this.id}`.trim();
}

addBookToLibrary();


