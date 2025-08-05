import * as THREE from "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.module.min.js";
import { createCamera } from "./camera.js";
import { audio } from "../../main_new.js";

let listenButton = document.getElementById("startButton");
let audioStream;
let sharedListener; // cache the listener so it's only added once
let mediaSourceNode; //cache for MediaElementSourceNode


// listenButton.addEventListener("click", () => {
//   audio.addEventListener("loadeddata", setStream);
// });

function setStream() {
  console.log("audio passed through");

  //create or reuse the listener
  if (!sharedListener) {
    sharedListener = new THREE.AudioListener();
    const camera = createCamera();
    camera.add(sharedListener);
  }

  audioStream = new THREE.PositionalAudio(sharedListener);

  //only create mediasource once
  if (!mediaSourceNode) {
    try {
      mediaSourceNode = sharedListener.context.createMediaElementSource(audio);
    } catch (err) {
      console.error("MediaElementSource already exists", err)
    }
  }

  //set node source
  audioStream.setNodeSource(mediaSourceNode);
  audioStream.setVolume(1);

  // const listener = new THREE.AudioListener();
  // const camera = createCamera();

  // camera.add(listener);

  // audioStream = new THREE.PositionalAudio(listener);
  // audioStream.setMediaElementSource(audio);
  // audioStream.setVolume(1);

  return audioStream;
}

export { setStream };
