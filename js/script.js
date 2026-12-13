//Func to toggle sidebars
let x = 0;
function sidebarToggle() {
    var sideL = document.getElementById("sidebar-l");
    var sideR = document.getElementById("sidebar-r");
    if (x == 0) {
        sideR.style.display = "none";
        sideL.style.display = "none";
        x = 1;
    }
    else if (x == 1) {
        sideR.style.display = "block";
        sideL.style.display = "block";
        x = 0;
    }
}

//Func to copy link
function copyLink() {
    navigator.clipboard.writeText(window.location.href)
        .then(() => {
            alert("Link copied to clipboard!");
        })
        .catch(err => {
            console.error("Failed to copy link: ", err);
        });
}
