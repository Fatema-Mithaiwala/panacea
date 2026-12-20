import { setConsoleFunction } from 'three'

/*
  React Three Fiber 9 still creates a THREE.Clock, which three.js now warns
  about on every visit. Nothing on this site uses it, so that one message is
  dropped and every other one passes through. Delete this file once React Three
  Fiber has moved to THREE.Timer.
*/
setConsoleFunction((type, message, ...params) => {
  if (String(message).includes('Clock: This module has been deprecated')) return
  console[type](message, ...params)
})
