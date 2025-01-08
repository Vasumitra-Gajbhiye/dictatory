"use strict";
import * as model from "./model.js";
import MeaningView from "./view.js";

const init = function () {
  model.preventDef();
  model.state.formEl.addEventListener("submit", model.getQuery);
  model.state.searchIconEl.addEventListener("click", model.getQuery);
};

export const render = function (data) {
  try {
    if (document.querySelector(".define")) {
      MeaningView.clearHtml();
    }

    MeaningView.renderWord(data.word);
    MeaningView.renderPhonetic(data.phonetic);

    data.allMean.forEach((mean, ind) => {
      MeaningView.renderPos(mean.pos);
      MeaningView.renderMean(mean.defArr, ind);
    });
  } catch (err) {
    console.log(err);
  }
};

export const noQuery = function (err) {
  model.clearState();
  render();
  MeaningView.renderErr(err);
};

init();
