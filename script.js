function generate() {
    let projects = document.getElementById("projectsSection")

    data.projects.forEach((e, k) => {
        let year = document.createElement("h3")

        if (k != 0) {
            projects.append(document.createElement("hr"))
        }

        year.setAttribute("class", "year")
        year.innerText = e.year
        projects.append(year)

        e.data.forEach((d) => {
            let div = document.createElement("div")
            div.setAttribute("onclick", `openWindow("${d.link}")`)
            projects.append(div)

            let img = document.createElement("img")
            img.setAttribute("src", `Images/${d.img}`)
            div.append(img)

            let div2 = document.createElement("div")
            div.append(div2)

            let name = document.createElement("h3")
            name.innerText = d.name
            div2.append(name)

            let description = document.createElement("p")
            description.innerText = d.description
            div2.append(description)
        })
    });
}