export function mount(selector) {
    const element = document.createElement("div");
    element.innerText = `Hello from App 2 - ${selector}`;
    element.style.color = "pink";
    console.log("foo");
    document.getElementById(selector).appendChild(element);
}