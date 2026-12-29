import Vue from "vue";
import Vuex from "vuex";

Vue.use(Vuex);

export default new Vuex.Store({
  state: {
    isMusicPlaying: false,
  },
  mutations: {
    setMusicPlaying(state, value) {
      state.isMusicPlaying = value;
    },
  },
  actions: {},
  modules: {},
});
