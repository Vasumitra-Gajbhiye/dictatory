"use strict";

class MeaningView {
  #defineBlockBox = document.querySelector(".define-block-box");
  #wordPhonetic = document.querySelector(".word-phonetic");
  #errBlock = document.querySelector(".error-block");

  clearHtml() {
    this.#wordPhonetic.innerHTML = "";
    this.#defineBlockBox.innerHTML = "";
  }

  renderWord(word) {
    this.#wordPhonetic.insertAdjacentHTML(
      "beforeend",
      `<p class="word">${word}</p>`
    );
  }

  renderPhonetic(phonetic) {
    // this.#phonetic.textContent = phonetic;
    this.#wordPhonetic.insertAdjacentHTML(
      "beforeend",
      `
    <p class="phonetic">${phonetic}</p>
    `
    );
  }

  renderPos(data) {
    this.#defineBlockBox.insertAdjacentHTML(
      "beforeend",
      `
    <div class="define-block">
      <div class="pos">
         <p>${data}:</p>
      </div>
      <ul class="define"></ul>
    </div>
     `
    );
    this.allDef = document.querySelectorAll(".define");
  }

  renderMean(ds, ind) {
    ds.forEach((d) => {
      this.allDef[ind].insertAdjacentHTML("beforeend", `<li>${d}</li>`);
    });
  }

  renderErr(err) {
    this.#errBlock.classList.add("showErr");
    setTimeout(() => {
      this.#errBlock.classList.remove("showErr");
    }, 5000);
  }
}

export default new MeaningView();
