export function mount(selector) {
    const element = document.createElement("div");
    element.innerText = `Hello from App 1 - ${selector}`;
    console.log("foo");
    document.getElementById(selector).appendChild(element);
}