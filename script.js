const canvas = document.getElementById("canvas");
const sizeSlider = document.getElementById("size-slider");
const speedSlider = document.getElementById("speed-slider");
const algoSelect = document.getElementById("algo-select");
const generateBtn = document.getElementById("generate-btn");
const sortBtn = document.getElementById("sort-btn");

let array = [];
let isSorting = false; // 정렬 중일 때 버튼을 막기 위한 상태 변수

// 1. 초기화 및 배열 생성
function init() {
    if (isSorting) return;
    array = [];
    canvas.innerHTML = "";
    let size = sizeSlider.value;

    for (let i = 0; i < size; i++) {
        let value = Math.floor(Math.random() * 100) + 5; // 5 ~ 105 사이 값
        array.push(value);
        
        let bar = document.createElement("div");
        bar.classList.add("bar");
        bar.style.height = `${value * 4}px`; // 시각적 증폭
        canvas.appendChild(bar);
    }
}

// 2. 딜레이 함수 (슬라이더 값에 따라 속도 조절)
function sleep() {
    // 슬라이더 값이 클수록 대기 시간이 짧아짐 (빠름)
    let delay = 101 - speedSlider.value; 
    return new Promise(resolve => setTimeout(resolve, delay));
}

// 3. 막대 교환 (화면 업데이트) 함수 분리 -> 공학적 모듈화!
async function swap(i, j) {
    let bars = document.getElementsByClassName("bar");
    let temp = array[i];
    array[i] = array[j];
    array[j] = temp;

    bars[i].style.height = `${array[i] * 4}px`;
    bars[j].style.height = `${array[j] * 4}px`;
}

// ================= [ 알고리즘 구현부 ] =================

// 알고리즘 1: 버블 정렬 O(n^2)
async function bubbleSort() {
    let bars = document.getElementsByClassName("bar");
    for (let i = 0; i < array.length - 1; i++) {
        for (let j = 0; j < array.length - i - 1; j++) {
            bars[j].style.backgroundColor = "#f43f5e"; // 빨강 (비교 중)
            bars[j + 1].style.backgroundColor = "#f43f5e";
            await sleep();

            if (array[j] > array[j + 1]) {
                await swap(j, j + 1);
            }
            bars[j].style.backgroundColor = "#38bdf8"; // 원래 색 복구
            bars[j + 1].style.backgroundColor = "#38bdf8";
        }
        bars[array.length - 1 - i].style.backgroundColor = "#10b981"; // 초록 (정렬 완료)
    }
    bars[0].style.backgroundColor = "#10b981";
}

// 알고리즘 2: 선택 정렬 O(n^2)
async function selectionSort() {
    let bars = document.getElementsByClassName("bar");
    for (let i = 0; i < array.length; i++) {
        let minIdx = i;
        bars[i].style.backgroundColor = "#f59e0b"; // 노랑 (현재 기준점)
        
        for (let j = i + 1; j < array.length; j++) {
            bars[j].style.backgroundColor = "#f43f5e";
            await sleep();
            
            if (array[j] < array[minIdx]) {
                if (minIdx !== i) bars[minIdx].style.backgroundColor = "#38bdf8";
                minIdx = j;
                bars[minIdx].style.backgroundColor = "#8b5cf6"; // 보라 (새로운 최솟값 발견)
            } else {
                bars[j].style.backgroundColor = "#38bdf8";
            }
        }
        await swap(i, minIdx);
        bars[minIdx].style.backgroundColor = "#38bdf8";
        bars[i].style.backgroundColor = "#10b981"; // 정렬 완료
    }
}

// 알고리즘 3: 삽입 정렬 O(n^2)
async function insertionSort() {
    let bars = document.getElementsByClassName("bar");
    bars[0].style.backgroundColor = "#10b981"; // 첫 요소는 정렬된 것으로 간주

    for (let i = 1; i < array.length; i++) {
        let j = i;
        while (j > 0 && array[j - 1] > array[j]) {
            bars[j].style.backgroundColor = "#f43f5e";
            await sleep();
            await swap(j, j - 1);
            bars[j].style.backgroundColor = "#10b981";
            j--;
        }
        bars[j].style.backgroundColor = "#10b981";
    }
}

// 알고리즘 4: 퀵 정렬 O(n log n) - 재귀 함수 사용
async function quickSort(start = 0, end = array.length - 1) {
    if (start >= end) {
        if (start === end) document.getElementsByClassName("bar")[start].style.backgroundColor = "#10b981";
        return;
    }
    
    let bars = document.getElementsByClassName("bar");
    let pivotIndex = start;
    let pivotValue = array[end];
    bars[end].style.backgroundColor = "#f59e0b"; // 피벗(기준점)은 노란색

    for (let i = start; i < end; i++) {
        bars[i].style.backgroundColor = "#f43f5e";
        await sleep();
        if (array[i] < pivotValue) {
            await swap(i, pivotIndex);
            bars[pivotIndex].style.backgroundColor = "#38bdf8";
            pivotIndex++;
        }
        bars[i].style.backgroundColor = "#38bdf8";
    }
    await swap(pivotIndex, end);
    bars[pivotIndex].style.backgroundColor = "#10b981"; // 피벗 정렬 완료
    
    await quickSort(start, pivotIndex - 1);
    await quickSort(pivotIndex + 1, end);
}

// ================= [ 제어 로직 ] =================

// 정렬 시작 버튼 클릭 시 실행
async function startSorting() {
    if (isSorting) return;
    isSorting = true;
    
    // 정렬 중에는 조작 버튼 막기 (안정성 확보)
    generateBtn.disabled = true;
    sortBtn.disabled = true;
    sizeSlider.disabled = true;
    algoSelect.disabled = true;

    const selectedAlgo = algoSelect.value;

    if (selectedAlgo === "bubble") await bubbleSort();
    else if (selectedAlgo === "selection") await selectionSort();
    else if (selectedAlgo === "insertion") await insertionSort();
    else if (selectedAlgo === "quick") await quickSort();

    // 정렬 끝나면 버튼 다시 활성화
    isSorting = false;
    generateBtn.disabled = false;
    sortBtn.disabled = false;
    sizeSlider.disabled = false;
    algoSelect.disabled = false;
}

// 슬라이더 변경 시 즉시 배열 재생성
sizeSlider.addEventListener("input", init);

// 창 로드 시 실행
window.onload = init;