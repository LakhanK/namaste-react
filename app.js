//const heading = React.createElement("TagName", {Place to define attributes of your Tag}, "Text/Tags innerHtml");
const heading = React.createElement("h1", {id: "heading"}, "Hello World From React!");
console.log(heading); //react element (JS Object ->props)
// nested element in react
const parent = React.createElement("div", {id: "parent"},
    React.createElement("div", {id: "child"}, [
        React.createElement("h1", {id: "h1"},"This is H1"),
        React.createElement("h1", {id: "h2"}, "This is H2")
    ])
);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);
// Here render method converting react element to real DOM (TagName).