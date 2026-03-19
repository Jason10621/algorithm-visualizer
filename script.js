const canvas = document.getElementById("canvas");
let array = [];

// 1. 무작위 배열 생성 및 화면에 그리기
function generateArray(size = 20) {
    canvas.innerHTML = ""; // 캔버스 초기화
    array = [];
    for (let i = 0; i < size; i++) {
        // 10 ~ 100 사이의 랜덤한 높이값 생성
        const value = Math.floor(Math.random() * 90) + 10;
        array.push(value);

        // 막대(div) 생성하여 화면에 추가
        const bar = document.createElement("div");
        bar.classList.add("bar");
        bar.style.height = `${value * 3}px`; // 시각적 효과를 위해 높이 증폭
        canvas.appendChild(bar);
    }
}

// 2. 애니메이션을 위한 딜레이 함수 (Sleep)
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// 3. 버블 정렬 알고리즘 및 시각화
async function bubbleSort() {
    let bars = document.getElementsByClassName("bar");
    
    for (let i = 0; i < array.length - 1; i++) {
        for (let j = 0; j < array.length - i - 1; j++) {
            // 현재 비교하는 두 막대를 붉은색으로 표시
            bars[j].style.backgroundColor = "red";
            bars[j + 1].style.backgroundColor = "red";
            
            await sleep(100); // 0.1초 대기 (애니메이션 효과)

            // 앞의 숫자가 뒤의 숫자보다 크면 자리 바꾸기
            if (array[j] > array[j + 1]) {
                // 배열 데이터 교환
                let temp = array[j];
                array[j] = array[j + 1];
                array[j + 1] = temp;

                // 화면(막대 높이) 교환
                bars[j].style.height = `${array[j] * 3}px`;
                bars[j + 1].style.height = `${array[j + 1] * 3}px`;
            }

            // 비교가 끝나면 원래 색으로 복구
            bars[j].style.backgroundColor = "#00d2ff";
            bars[j + 1].style.backgroundColor = "#00d2ff";
        }
        // 가장 큰 수는 맨 뒤로 정렬되었으므로 초록색으로 표시
        bars[array.length - 1 - i].style.backgroundColor = "green";
    }
    // 마지막 남은 1개도 초록색으로 변경
    bars[0].style.backgroundColor = "green";
}

// 웹페이지가 열릴 때 처음 한 번 실행
window.onload = generateArray;