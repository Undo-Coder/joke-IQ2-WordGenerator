// このファイルはもともと私が書いたpythonコードをAiの支援によりjsファイルに変換しました。
// （私のjsのレベルはまだ初級なので）
// また、変換した後自分で音声のコードも後付けしました。
// mode = "sample"の部分をtemp内の好きなフォルダに替えることができます。

const outputText = document.getElementById("outputText");
const generateBtn = document.getElementById("generateBtn");
const IupdateLogs = document.getElementById("UpdateLogs");

const dirPath = "temp";
const mode = "sample";
const file = `${dirPath}/${mode}`;

let Word_Library = [];
let Adjective_Library = [];
let End_Library = [];

let UpdateLogs = [];

//音読

voices = []

speechSynthesis.addEventListener('voiceschanged', e => {
  voices = speechSynthesis.getVoices();
});

const SpeakStart = (speakText) => 
{
    speechSynthesis.cancel();
    const uttr = new SpeechSynthesisUtterance(speakText)
    
    var voice = ChoiceVoice(uttr);
    uttr.voice = voice[0];
    uttr.pitch = voice[1];
    uttr.rate = 0.5 + speakText.length * 0.05;
    
    speechSynthesis.speak(uttr);
}

const ChoiceVoice = (_uttr) =>
{
    for (let i = 0; i < voices.length; i++) {
        if (voices[i].lang === 'ja-JP') {
            _uttr.voice = voices[i]
            if (randint(0,5) == 1) break;
        }
    }

    _uttr.pitch = randint(0,6);
    return [_uttr.voice,_uttr.pitch];
}

// テキストファイルを読み込む
async function loadLibrary(filename) {
    const response = await fetch(`${file}/${filename}`);

    if (!response.ok) {
        throw new Error(`読み込み失敗: ${filename}`);
    }

    const text = await response.text();

    return text
        .split(/\r?\n/)
        .map(word => word.trimEnd())
        .filter(word => word !== "");
}

async function getUpdateLogs()
{
    const response = await fetch(`updateLog/log.txt`);

    if (!response.ok) {
        throw new Error(`読み込み失敗: updateLog`);
    }
    const text = await response.text();

    return text
        .split(/\r?\n/)
        .map(word => word.trimEnd())
}
function SetUpdateLogs(list)
{
    Logs = "";

    for (i = 0 ; i < list.length ; i++)
    {
        Logs = Logs + list[i] + "<br><br>"
    }
    IupdateLogs.innerHTML = Logs;
}


// ライブラリの初期化
async function init() {
    try {
        generateBtn.disabled = true;

        [
            Word_Library,
            Adjective_Library,
            End_Library,
            UpdateLogs
        ] = await Promise.all([
            loadLibrary("WordLib.txt"),
            loadLibrary("AdjectiveLib.txt"),
            loadLibrary("EndLib.txt"),
            getUpdateLogs()
        ]);

        generateBtn.disabled = false;

        SetUpdateLogs(UpdateLogs);

    } catch (error) {
        console.error(error);
        outputText.textContent = "ライブラリの読み込みに失敗しました。";
    }
}

// ランダムに要素を取得
function choice(array) {
    return array[Math.floor(Math.random() * array.length)];
}

// Pythonの randint(a, b) 相当
function randint(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// 文章生成
function Gen(
    list,
    Wordrange,
    beginning_word = "",
    end_word = "",
    join_word = "",
    adjective_lib = null,
    adjective_range = 0,
    end_lib = null,
    end_range = 0
) {
    let Word = "";

    if (adjective_range > 0 && adjective_lib !== null) {
        for (let i = 0; i < adjective_range; i++) {
            Word += choice(adjective_lib);
        }
    }

    for (let i = 0; i < Wordrange; i++) {
        Word += choice(list);
    }

    if (end_range > 0 && end_lib !== null) {
        for (let i = 0; i < end_range; i++) {
            end_word += choice(end_lib);
        }
    }

    Word = beginning_word + Word + end_word;

    return Word;
}

// 文章生成処理
function GenOutput() {
    let Output = Gen(
        Word_Library,
        randint(1,2),
        "",
        "",
        "",
        Adjective_Library,
        randint(0,1),
        End_Library,
        randint(0, 1)
    );

    Output = Output.replaceAll(
        "[Use]",
        Gen(
            Word_Library,
            1,
            "",
            "",
            "",
            Adjective_Library,
            0,
            End_Library,
            0
        )
    );

    return Output;
}

// ボタンクリック
generateBtn.addEventListener("click", function() {
    output = GenOutput();
    if ('speechSynthesis' in window) {
        SpeakStart(output);
    }
    outputText.innerHTML = output;
});

// 初期化
init();

//Xにポスト　ボタン

function postToX() 
{
    const resultText = outputText.textContent;  
    const link = "https://undo-coder.github.io/joke-IQ2-WordGenerator/";
    const url = "https://twitter.com/intent/tweet?text=" + encodeURIComponent(resultText + "\n\n" +"IQ2言葉ジェネレーター："+link);
    window.open(url, "_blank");
}