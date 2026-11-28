function updateTitle() {
    var greeting = localStorage.getItem('greeting');
    document.title = greeting;
}

updateTitle();