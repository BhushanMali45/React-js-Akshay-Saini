    //   <div id="parent">
    //      <div id="child1">
    //         <h1></h1>
    //         <h5></h5>
    //      </div>
    //      <div id="child2">
    //         <h1></h1>
    //         <h5></h5>
    //      </div>
    // </div>    
    
    
    const parent=React.createElement("div",{id:"parent"}, [React.createElement("div",{id:"child1"},
        React.createElement("h1",{},"child 1" )),React.createElement("div",{id:"child1"},
        React.createElement("h1",{},"child 2" ))]);


        console.log(parent);
        const root=ReactDOM.createRoot(document.getElementById("root"));
        root.render(parent);





    // const heading=React.createElement("h1",{id:"parent"},"hello Recat.........");

    // console.log(heading);//object

    // const root =ReactDOM.createRoot(document.getElementById("root"));

    // root.render(heading);