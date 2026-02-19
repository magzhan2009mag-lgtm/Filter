/* Tasks ClassWork
const message = document.getElementById("message");
const btn = document.getElementById("btn");
const StyleBtn= document.getElementById("StyleBtn");
const toggleBtn = document.getElementById("toggleBtn")

btn.addEventListener("click", () =>{
    message.textContent = "Hello! You clicked the button";
});

StyleBtn.addEventListener("click", () => {
  message.style.color="white";
  message.style.background="black";
  message.style.padding="10px";
});

message.style.fontSize="32px";
message.style.border="2px solid darkblue"
message.style.marginRight="20px"

toggleBtn.addEventListener("click", () => {
    if (message.style.display === "none"){
        message.style.display = "block";
    } else {
        message.style.display = "none";
    }
});

const title = document.getElementById("title");
const changeBtn = document.getElementById("changeBtn");
changeBtn.addEventListener("click", () => {
    title.textContent = "Hello Erke! How are you?";
    title.style.color = "white";
    title.style.backgroundColor = "darkblue";
    title.style.padding = "10px"
    title.style.border = "2px solid black"
    title.style.fontSize = "30px"
    title.style.textAlign="center"
});  */


/*const text = document.getElementById("text");
const btn1 = document.getElementById("btn1")
btn1.addEventListener("click" , () => {
    text.classList.toggle("hidden")
})*/


/*const text2 = document.getElementById("text2");
const sizeBtn2 = document.getElementById("sizeBtn2");
sizeBtn2.addEventListener("click", () => {
    text2.classList.toggle("big");
})*/


/*const themeBtn = document.getElementById("themeBtn")
themeBtn.addEventListener("click" , () => {
    document.body.classList.toggle("dark")
})*/


/*const text3 = document.getElementById("text3");
const btn3 = document.getElementById("btn3");

btn3.addEventListener("click" , () => {
    text3.classList.toggle("off");
    text3.textContent = "STATUS: ON";
});*/


// 29.01

/*const nameInput = document.getElementById("name");
const btn = document.getElementById("btn");
const result = document.getElementById("result");
btn.addEventListener("click", () => {
    result.textContent = nameInput.value;
});*/


/*const username = document.getElementById("username");
const greetbtn = document.getElementById("greetbtn");
const message = document.getElementById("message");
greetBtn.addEventListener("click" , () => {
    message.textContent = "Hello," + username.value + "!"; 
}); */


/*const input = document.getElementById("text");
const btn = document.getElementById("btn");
const output = document.getElementById("output");
btn.addEventListener("click" , () => {
    output.textContent = input.value;
    input.value = "";
});*/


/*const liveInput = document.getElementById("liveInput");
const preview = document.getElementById("preview")
liveInput.addEventListener("input" , () => {
    preview.textContent = liveInput.value;
})*/


/*const text = document.getElementById("text")
const count = document.getElementById("count")
text.addEventListener("input", () => {
    count.textContent = text.value.length;
}); */


/*const input = document.getElementById("input");
const btn = document.getElementById("btn");
input.addEventListener("input" , () => {
    if (input.value === ""){
        btn.disabled = true;
    } else {
        btn.disabled = false;
    }
});*/


/*const numInput = document.getElementById("numInput");
const btn = document.getElementById("btn");
const result = document.getElementById("result");
btn.addEventListener("click" , () => {
    result.textContent = Number (numInput.value)*2;
});*/


/*const form = document.getElementById("myForm")
const nameInput = document.getElementById("name")
const result = document.getElementById("result")
form.addEventListener("submit",() => {
    event.preventDefault();
    result.textContent = nameInput.value;
});*/


/*const form = document.getElementById("form")
const nameInput = document.getElementById("name")
const result = document.getElementById("result")
form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (nameInput.value === ""){
        message.textContent = "Name is reguired"
    } else {
        message.textContent = "Form submitted"
    }
});*/


/*const form = document.getElementById("form")
const nameInput = document.getElementById("name")
const ageInput = document.getElementById("age")
const result = document.getElementById("result")
form.addEventListener("submit", (e) => {
    e.preventDefault();
    result.textContent=
    "Name: " + nameInput.value + ", Age: " + ageInput.value;
});*/


/*const form = document.getElementById("form")
const input = document.getElementById("input")
const result = document.getElementById("result")
form.addEventListener("submit" ,(e) => {
    e.preventDefault();
    result.textContent = "Submit: " + input.value;
})
btn.addEventListener("click", () => {
    console.log("Button clicked")
});*/


/*const agree = document.getElementById("agree")
const result = document.getElementById("result")
agree.addEventListener("change" , () => {
    result.textContent = agree.checked;
});*/


/*const male = document.getElementById("male");
const female = document.getElementById("female");
const btn = document.getElementById("btn");
const result = document.getElementById("result");
btn.addEventListener("click" , () => {
    if(male.checked){
        result.textContent = male.value
    } else {
        result.textContent = female.value
    }
});*/


/*const city = document.getElementById("city");
const result = document.getElementById("result");

city.addEventListener("change", () => {
  result.textContent = city.value;
});*/


/*Slide 67
const agree = document.getElementById("agree");
const result = document.getElementById("result");
agree.addEventListener("change", () => {
  if (agree.checked) {
    result.textContent = "Thank you for agreeing";
  } else {
    result.textContent = "";
  }
});*/


/*Slide 68 
const city = document.getElementById("city"); 
const result = document.getElementById("result"); 
city.addEventListener("change", () => { 
  if (city.value === "") { 
    result.textContent = "Please select a city";
  } else { 
    result.textContent = city.value;
  }
});*/


/*Slide 69
const radios = document.querySelectorAll('input[name="gender"]');
const result = document.getElementById("result");
radios.forEach(radio => {
  radio.addEventListener("change", () => {
    result.textContent = radio.value;
  });
});*/

// const buttons = document.querySelectorAll('.btn')
// const result = document.querySelector('#result')
// buttons.forEach((btn) => {
//     btn.addEventListener('click', () => {
//         result.textContent = btn.textContent
//     })
// })

// const texts = document.querySelectorAll('.text')

// texts.forEach((text) => {
//     text.addEventListener('click', () => {
//         texts.forEach((t) => t.classList.remove('active'))
//         text.classList.add('active')
//     })
// })

// const btn = document.querySelectorAll('.tab')

// btn.forEach((tab) => {
//         tab.addEventListener('click', () => {
//             btn.forEach((t) => t.classList.remove('active'))
//             tab.classList.add('active')
//         })
//     })
// let count1 = 0
// let count2 = 0
// let count3 = 0

// const plus1 = document.querySelector('.plus1')
// const plus2 = document.querySelector('.plus2')
// const plus3 = document.querySelector('.plus3')
// const minus1 = document.querySelector('.minus1')
// const minus2 = document.querySelector('.minus2')
// const minus3 = document.querySelector('.minus3')
// const countEl1 = document.querySelector('#count1')
// const countEl2 = document.querySelector('#count2')
// const countEl3 = document.querySelector('#count3')
// const totalEl = document.querySelector('#info')
// const submitBtn = document.querySelector('#submit')
// const form = document.querySelector('#form')
// const reset = document.querySelector('#reset')

// function updateTotal() {
//     const total = count1 + count2 + count3
//     totalEl.textContent = total
//     if (total == 0) {

//     }
// }

// plus1.addEventListener('click', () => {

//     count1++
//     countEl1.textContent = count1

//     updateTotal()
// })

// minus1.addEventListener('click', () => {
//     count1--
//     countEl1.textContent = count1

//     updateTotal()
// })
// plus2.addEventListener('click', () => {
//     count2++
//     countEl2.textContent = count2

//     updateTotal()
// })

// minus2.addEventListener('click', () => {
//     count2--
//     countEl2.textContent = count2

//     updateTotal()
// })
// plus3.addEventListener('click', () => {
//     count3++
//     countEl3.textContent = count3

//     updateTotal()
// })

// minus3.addEventListener('click', () => {
//     count3--
//     countEl3.textContent = count3

//     updateTotal()
// })
// reset.addEventListener('click', () => {
//     countEl1.textContent = "0"
//     countEl2.textContent = "0"
//     countEl3.textContent = "0"
// })

// form.addEventListener('submit', (e) => {
//     e.preventDefault();
//     alert('Form submitted!')
// })
/*const btn1 = document.getElementById("btn1");
const btn2 = document.getElementById("btn2");
btn1.addEventListener("click", function() {
  btn1.textContent = "Clicked 1";
});
btn2.addEventListener("click", function() {
  btn2.textContent = "Clicked 2";
});*/


// const box = document.getElementById("box");
// box.addEventListener("click", function(event) {
//     console.log("event:", event);
//     console.log("event.target:", event.target);
// });


// const cards = document.getElementById("cards");
// cards.addEventListener("click", function(event) {
//     if (event.target.classList.contains("card")) {
//         event.target.style.background = "lightblue";
//     }
// });


// const list = document.getElementById("list");
// list.addEventListener("click", function(event) {
//     if (event.target.tagName === "BUTTON") {
//         event.target.parentElement.remove();
//     }
// });

// const colors = document.getElementById('colors')

// colors.addEventListener('click', function(event) {
//     if (event.target.tageName === "BUTTON") return;

//     const color = event.target.dataset.color;
//     document.body.style.backgroundColor = color
// })
// const table = document.getElementById('table')

// table.addEventListener('click', (event) => {
//     if (event.target.tagName === 'TD') {
//         event.target.parentElement.style.background = 'yellow'
//     }
// })

// const box = document.getElementById('box')
// const result = document.getElementById('result')

// box.addEventListener('click', function(event) {
//     if (event.target.tageName === "BUTTON") return;

//     const number = event.target.dataset.number
//     result.textContent = number
// })
// let total = 0
// const box = document.getElementById('box')
// const result = document.getElementById('result')

// box.addEventListener('click', function(event) {
//     if (event.target.tageName === "BUTTON") return;

//     const number = Number(event.target.dataset.number)
//     total += number
//     result.textContent = total
// })

// const openBtn = document.getElementById('openBtn')
// const closeBtn = document.getElementById('closeBtn')
// const modal = document.getElementById('modal')

// openBtn.addEventListener('click', () => {
//     modal.classList.add('show')
// })
// closeBtn.addEventListener('click', () => {
//     modal.classList.remove('show')
// })

// const title = document.getElementById('title')
// const btn = document.getElementById('btn')

// btn.addEventListener('click', () => {
//     title.innerHTML = 'Wellcome Students'
// })

// const students = [
//     { name: 'Ali', course: 1 },
//     { name: 'Dana', course: 2 },
//     { name: 'Aruzhan', course: 1 }
// ];
// const list = document.getElementById('list');

// students.forEach((students) => {
//     list.innerHTML += `<li>${students.name} - Course: ${students.course}</li>`
// });

// const students = ['Tanaka', 'Ellie', 'Magzhan', 'Joel', 'Dina', 'Kratos', 'Leon', 'Alma', 'Emre', 'Adda', 'MaoMao', 'Naruto', 'Sasuke', 'Eren', 'Ilias', 'Aruzhan']

// const list = document.getElementById('list')
// const search = document.getElementById('search')

// function render(arr) {
//     list.innerHTML = ''

//     arr.forEach((name) => {
//         list.innerHTML += `<li>${name}</li>`
//     });
// }
// render(students)

// search.addEventListener('input', () => {
//     const value = search.value.toLowerCase()
//     const filtered = students.filter(function(name) {
//         return name.toLowerCase().includes(value)
//     })
//     render(filtered)
// })
const students = [
    { name: "Ali", surname: "Khan", age: 18, course: 1, city: "Almaty", university: "SDU" },
    { name: "Dana", surname: "Aman", age: 19, course: 2, city: "Astana", university: "ENU" },
    { name: "Aruzhan", surname: "Serik", age: 18, course: 1, city: "Shymkent", university: "AUES" },
    { name: "Nursultan", surname: "Bek", age: 20, course: 3, city: "Karagandy", university: "KarU" },
    { name: "Madi", surname: "Zhan", age: 19, course: 2, city: "Taraz", university: "TarU" },
    { name: "Aigerim", surname: "Tursyn", age: 18, course: 1, city: "Kostanay", university: "KSU" },
    { name: "Zhan", surname: "Aliyev", age: 18, course: 1, city: "Aktobe", university: "Zhubanov" },
    { name: "Asyl", surname: "Mukhan", age: 21, course: 3, city: "Pavlodar", university: "Toraighyrov" },
    { name: "Zeynep", surname: "Omar", age: 19, course: 2, city: "Semey", university: "Semey Medical" },
    { name: "Malik", surname: "Sadyk", age: 20, course: 2, city: "Atyrau", university: "Atyrau University" },
    { name: "Gulim", surname: "Nur", age: 21, course: 3, city: "Kokshetau", university: "Kokshe" },
    { name: "Yakub", surname: "Temir", age: 18, course: 1, city: "Almaty", university: "KBTU" },
    { name: "Balym", surname: "Erkin", age: 19, course: 2, city: "Astana", university: "Nazarbayev University" },
    { name: "Nurbergen", surname: "Kali", age: 18, course: 1, city: "Oral", university: "WKU" },
    { name: "Tanya", surname: "Ivanova", age: 18, course: 1, city: "Petropavl", university: "MKO" },
    { name: "Linara", surname: "Bekova", age: 19, course: 2, city: "Shymkent", university: "SKSU" },
    { name: "Pikon", surname: "Lee", age: 20, course: 3, city: "Karagandy", university: "KarTU" },
    { name: "Dias", surname: "Amir", age: 20, course: 2, city: "Almaty", university: "IITU" },
    { name: "Kamila", surname: "Nurly", age: 21, course: 4, city: "Astana", university: "ENU" },
    { name: "Eldar", surname: "Sapar", age: 19, course: 2, city: "Aktau", university: "Yessenov" },
    { name: "Amina", surname: "Ulan", age: 18, course: 1, city: "Kyzylorda", university: "Korkyt Ata" },
    { name: "Sanzhar", surname: "Bai", age: 22, course: 4, city: "Kostanay", university: "KSU" },
    { name: "Madina", surname: "Ospan", age: 20, course: 3, city: "Taraz", university: "TarU" },
    { name: "Rauan", surname: "Tulep", age: 21, course: 3, city: "Pavlodar", university: "Toraighyrov" },
    { name: "Akerke", surname: "Dulat", age: 19, course: 2, city: "Semey", university: "Shakarim University" },
    { name: "Timur", surname: "Nabi", age: 18, course: 1, city: "Atyrau", university: "Atyrau University" },
    { name: "Anel", surname: "Rys", age: 20, course: 3, city: "Almaty", university: "KazNU" },
    { name: "Ilyas", surname: "Murat", age: 21, course: 4, city: "Astana", university: "Nazarbayev University" },
    { name: "Miras", surname: "Bolat", age: 19, course: 2, city: "Oral", university: "WKU" },
    { name: "Nazym", surname: "Kair", age: 18, course: 1, city: "Shymkent", university: "SKSU" },
    { name: "Aidar", surname: "Sulei", age: 20, course: 3, city: "Karagandy", university: "KarU" },
    { name: "Aruzhan", surname: "Tlegen", age: 22, course: 4, city: "Aktobe", university: "Zhubanov" },
    { name: "Bekzat", surname: "Rakhim", age: 19, course: 2, city: "Petropavl", university: "MKO" },
    { name: "Sofia", surname: "Kim", age: 18, course: 1, city: "Almaty", university: "SDU" },
    { name: "Roman", surname: "Petrov", age: 20, course: 3, city: "Kokshetau", university: "Kokshe" },
    { name: "Zarina", surname: "Abil", age: 21, course: 4, city: "Kyzylorda", university: "Korkyt Ata" },
    { name: "Rustem", surname: "Kenzhe", age: 19, course: 2, city: "Aktau", university: "Yessenov" },
    { name: "Aisha", surname: "Kuda", age: 18, course: 1, city: "Taraz", university: "TarU" },
    { name: "Maksat", surname: "Orda", age: 22, course: 4, city: "Pavlodar", university: "Toraighyrov" },
    { name: "Saltanat", surname: "Baken", age: 20, course: 3, city: "Semey", university: "Semey Medical" },
    { name: "Alibi", surname: "Esen", age: 19, course: 2, city: "Atyrau", university: "Atyrau University" },
    { name: "Dinara", surname: "Mukan", age: 21, course: 4, city: "Almaty", university: "KBTU" },
    { name: "Ernar", surname: "Kuat", age: 18, course: 1, city: "Astana", university: "ENU" },
    { name: "Merey", surname: "Sabit", age: 20, course: 3, city: "Karagandy", university: "KarTU" },
    { name: "Arman", surname: "Zholdas", age: 19, course: 2, city: "Oral", university: "WKU" },
    { name: "Laura", surname: "Ait", age: 22, course: 4, city: "Shymkent", university: "AUES" },
    { name: "Adil", surname: "Yermek", age: 18, course: 1, city: "Kostanay", university: "KSU" },
    { name: "Inkar", surname: "Boris", age: 20, course: 3, city: "Aktobe", university: "Zhubanov" },
    { name: "Temirlan", surname: "Nurpeis", age: 21, course: 4, city: "Petropavl", university: "MKO" },
    { name: "Ayaulym", surname: "Ser", age: 19, course: 2, city: "Almaty", university: "IITU" }
];

const list = document.querySelector("#list");
const searchInput = document.querySelector("#search");
const courseSelect = document.querySelector("#course");
const citySelect = document.querySelector("#city");
const universitySelect = document.querySelector("#university");
const sortNameSelect = document.querySelector("#sortName");
const sortAgeSelect = document.querySelector("#sortAge");
const sortCitySelect = document.querySelector("#sortCity");
const sortUniversitySelect = document.querySelector("#sortUniversity");
const countShown = document.querySelector("#countShown");
const countTotal = document.querySelector("#countTotal");
const resetBtn = document.querySelector("#reset");

function getUniqueValues(key) {
    return [...new Set(students.map((student) => student[key]))];
}

function fillSelect(select, values, firstOptionText) {
    const options = [`<option value="all">${firstOptionText}</option>`];
    values.forEach((value) => {
        options.push(`<option value="${value}">${value}</option>`);
    });
    select.innerHTML = options.join("");
}

function initFilters() {
    fillSelect(courseSelect, getUniqueValues("course").sort((a, b) => a - b), "Все курсы");
    fillSelect(citySelect, getUniqueValues("city").sort((a, b) => a.localeCompare(b)), "Все города");
    fillSelect(
        universitySelect,
        getUniqueValues("university").sort((a, b) => a.localeCompare(b)),
        "Все места учебы"
    );
}

function render(items) {
    countShown.textContent = items.length;
    countTotal.textContent = students.length;
    list.innerHTML = "";

    if (items.length === 0) {
        list.innerHTML = `<li class="empty">Ничего не найдено по текущим фильтрам.</li>`;
        return;
    }

    items.forEach((student) => {
        list.innerHTML += `
      <li>
        <strong>${student.name} ${student.surname}</strong>
        <div class="badge-row">
            <span class="badge">Age: ${student.age}</span>
            <span class="badge">Course: ${student.course}</span>
            <span class="badge">City: ${student.city}</span>
            <span class="badge">Study: ${student.university}</span>
        </div>
      </li>
    `;
    });
}

function sortByRule(items, rule, field) {
    const sorted = [...items];
    if (rule === "none") return sorted;

    if (field === "age") {
        if (rule === "asc") sorted.sort((a, b) => a.age - b.age);
        if (rule === "desc") sorted.sort((a, b) => b.age - a.age);
        return sorted;
    }

    if (rule === "asc") sorted.sort((a, b) => String(a[field]).localeCompare(String(b[field])));
    if (rule === "desc") sorted.sort((a, b) => String(b[field]).localeCompare(String(a[field])));
    return sorted;
}

function applyAll() {
    const text = searchInput.value.toLowerCase().trim();
    const courseValue = courseSelect.value;
    const cityValue = citySelect.value;
    const universityValue = universitySelect.value;
    const sortNameValue = sortNameSelect.value;
    const sortAgeValue = sortAgeSelect.value;
    const sortCityValue = sortCitySelect.value;
    const sortUniversityValue = sortUniversitySelect.value;

    let result = [...students];

    if (text) {
        result = result.filter((student) => {
            return (
                student.name.toLowerCase().includes(text) ||
                student.surname.toLowerCase().includes(text) ||
                student.city.toLowerCase().includes(text) ||
                student.university.toLowerCase().includes(text)
            );
        });
    }

    if (courseValue !== "all") {
        result = result.filter((student) => student.course === Number(courseValue));
    }

    if (cityValue !== "all") {
        result = result.filter((student) => student.city === cityValue);
    }

    if (universityValue !== "all") {
        result = result.filter((student) => student.university === universityValue);
    }

    result = sortByRule(result, sortNameValue, "name");
    result = sortByRule(result, sortAgeValue, "age");
    result = sortByRule(result, sortCityValue, "city");
    result = sortByRule(result, sortUniversityValue, "university");

    render(result);
}

searchInput.addEventListener("input", applyAll);
courseSelect.addEventListener("change", applyAll);
citySelect.addEventListener("change", applyAll);
universitySelect.addEventListener("change", applyAll);
sortNameSelect.addEventListener("change", applyAll);
sortAgeSelect.addEventListener("change", applyAll);
sortCitySelect.addEventListener("change", applyAll);
sortUniversitySelect.addEventListener("change", applyAll);

resetBtn.addEventListener("click", () => {
    searchInput.value = "";
    courseSelect.value = "all";
    citySelect.value = "all";
    universitySelect.value = "all";
    sortNameSelect.value = "none";
    sortAgeSelect.value = "none";
    sortCitySelect.value = "none";
    sortUniversitySelect.value = "none";
    render(students);
});

initFilters();
render(students);
