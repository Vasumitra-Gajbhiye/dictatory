"use strict";
import { render, noQuery } from "./controller.js";

// STATE
export let state = {
  formEl: document.querySelector(".form"),
  queryEl: document.querySelector(".query"),
  searchIconEl: document.querySelector(".search-icon"),
  query: "",
  word: "",
  phonetic: "",
  allMean: [],
};

// HELPER
const definition = function (d) {
  this.pos = d.partOfSpeech;
  this.defArr = [];
  this.definition = d.definitions;

  // this.definition.forEach((def, i) => {
  //   this.defArr.push((window["def" + [i + 1].toString()] = def.definition));
  // });
};

const capitalize = function (word) {
  return word[0].toUpperCase() + word.slice(1);
};

export const clearState = function () {
  state.word = "";
  state.phonetic = "";
  state.allMean = [];
  state.allMean.pos = "";
  state.allMean.defArr = [];
  state.allMean.definition = [];
};

// MAIN
export const preventDef = function () {
  state.formEl.addEventListener("submit", function (e) {
    e.preventDefault();
  });
};

export const getQuery = function () {
  state.query = state.queryEl.value;
  clearState();
  getDefine();
};

export const getDefine = async function () {
  try {
    const res = await fetch(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${state.query}`
    );
    const data = await res.json();

    storeData(data);
  } catch (err) {
    console.log(err);
    noQuery(err);
  }
};

const storeData = function (data) {
  state.word = capitalize(data[0].word);
  state.phonetic = data[0].phonetic;

  data.forEach((d) => {
    d.meanings.forEach((mean, i) => {
      state.allMean.push(new definition(mean));
    });
  });

  updateState(state);
};

const updateState = function () {
  state.allMean.forEach((mean, i) => {
    state.allMean[i].pos = capitalize(mean.pos);
  });

  state.allMean.forEach((mean, i) => {
    mean.definition.forEach((def) => {
      state.allMean[i].defArr.push(def.definition);
    });
  });

  render(state);
};
