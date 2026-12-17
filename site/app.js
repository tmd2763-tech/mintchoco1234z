const menuButton = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

if (menuButton && mainNav) {
  menuButton.addEventListener("click", () => {
    const expanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!expanded));
    menuButton.querySelector(".sr-only").textContent = expanded ? "메뉴 열기" : "메뉴 닫기";
    mainNav.classList.toggle("is-open", !expanded);
  });
  mainNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      mainNav.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.querySelector(".sr-only").textContent = "메뉴 열기";
    }
  });
}

const curriculumTabs = document.querySelector("[data-curriculum-tabs]");
if (curriculumTabs) {
  const courseData = {
    1: {
      title: "기초를 쌓는 시기",
      caption: "프로그래밍과 수학 기초를 익힙니다.",
      courses: [["컴퓨터프로그래밍Ⅰ(PBL)", "1학년 · 1학기"], ["소프트웨어개론(SW)", "1학년 · 1학기"], ["확률통계(Flip)", "1학년 · 1학기"], ["이산수학", "1학년 · 2학기"], ["웹프로그래밍 및 AI 에이전트 활용", "1학년 · 2학기"]]
    },
    2: {
      title: "자료와 알고리즘을 익히는 시기",
      caption: "컴퓨터 구조와 자료 처리, 응용 프로그래밍을 배웁니다.",
      courses: [["컴퓨터구조", "2학년 · 1학기"], ["객체지향프로그래밍", "2학년 · 1학기"], ["데이터구조(PBL)", "2학년 · 1학기"], ["리눅스프로그래밍(PBL)", "2학년 · 1학기"], ["알고리즘(PBL)", "2학년 · 2학기"], ["데이터베이스", "2학년 · 2학기"], ["모바일프로그래밍", "2학년 · 2학기"]]
    },
    3: {
      title: "시스템과 응용을 연결하는 시기",
      caption: "운영체제부터 인공지능과 프로젝트까지 다룹니다.",
      courses: [["운영체제(PBL)", "3학년 · 1학기"], ["네트워크(PBL)", "3학년 · 1학기"], ["소프트웨어공학(PBL)", "3학년 · 1학기"], ["인공지능(PBL)", "3학년 · 1학기"], ["웹서버프로그래밍(PBL)", "3학년 · 2학기"], ["데이터과학개론(PBL)", "3학년 · 2학기"]]
    },
    4: {
      title: "프로젝트로 전문성을 넓히는 시기",
      caption: "캡스톤 설계와 관심 분야의 심화 과목을 살펴봅니다.",
      courses: [["소프트웨어캡스톤디자인Ⅰ", "4학년 · 1학기"], ["컴퓨터비전(PBL)", "4학년 · 1학기"], ["시계열 데이터 분석 및 예측", "4학년 · 1학기"], ["소프트웨어캡스톤디자인Ⅱ", "4학년 · 2학기"], ["지능형소프트웨어(PBL)", "4학년 · 2학기"], ["고성능컴퓨팅(PBL)", "4학년 · 2학기"]]
    }
  };

  const yearNumber = document.querySelector("#year-number");
  const yearTitle = document.querySelector("#year-title");
  const yearCaption = document.querySelector("#year-caption");
  const courseList = document.querySelector("#course-list");
  const yearChip = document.querySelector(".year-chip");

  curriculumTabs.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-year]");
    if (!button) return;
    const selectedYear = button.dataset.year;
    const selectedData = courseData[selectedYear];
    curriculumTabs.querySelectorAll("button[data-year]").forEach((tab) => {
      tab.setAttribute("aria-pressed", String(tab === button));
    });
    yearNumber.textContent = "0" + selectedYear;
    yearTitle.textContent = selectedData.title;
    yearCaption.textContent = selectedData.caption;
    yearChip.textContent = "YEAR " + selectedYear;
    courseList.replaceChildren(...selectedData.courses.map(([name, term], index) => {
      const item = document.createElement("li");
      const number = document.createElement("span");
      const course = document.createElement("strong");
      const semester = document.createElement("small");
      number.textContent = String(index + 1).padStart(2, "0");
      course.textContent = name;
      semester.textContent = term;
      item.append(number, course, semester);
      return item;
    }));
  });
}

const facultyToggles = document.querySelectorAll("[data-faculty-toggle]");
facultyToggles.forEach((toggle) => {
  toggle.addEventListener("click", () => {
    const alreadySelected = toggle.getAttribute("aria-pressed") === "true";
    facultyToggles.forEach((button) => {
      button.setAttribute("aria-pressed", "false");
      button.closest(".faculty-card")?.classList.remove("is-highlighted");
    });
    if (!alreadySelected) {
      toggle.setAttribute("aria-pressed", "true");
      toggle.closest(".faculty-card")?.classList.add("is-highlighted");
    }
  });
});
