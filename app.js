const scene = document.querySelector('a-scene');
const catTarget = document.querySelector('#cat-target');
const itemTarget = document.querySelector('#item-target');
const sceneTarget = document.querySelector('#scene-target');

const catMotion = document.querySelector('#cat-motion');
const powerRing = document.querySelector('#power-ring');
const catFish = document.querySelector('#cat-fish');
const catForest = document.querySelector('#cat-forest');

const catStatus = document.querySelector('#cat-status');
const itemStatus = document.querySelector('#item-status');
const sceneStatus = document.querySelector('#scene-status');
const message = document.querySelector('#message');

const state = {
  catSeen: false,
  itemSeen: false,
  sceneSeen: false
};
let animationMode = 'idle';

function shouldPowerCat() {
  return state.catSeen && state.itemSeen;
}

function shouldShowForest() {
  return state.catSeen && state.sceneSeen;
}

function render() {
  const powered = shouldPowerCat();
  const inForest = shouldShowForest();
  const eatingInForest = powered && state.sceneSeen;

  catStatus.textContent = state.catSeen ? 'พบแล้ว' : 'ยังไม่พบ';
  itemStatus.textContent = state.itemSeen ? 'พบแล้ว' : 'ยังไม่พบ';
  sceneStatus.textContent = state.sceneSeen ? 'พบแล้ว' : 'ยังไม่พบ';

  powerRing.setAttribute('visible', powered);
  catFish.setAttribute('visible', powered);
  catForest.setAttribute('visible', inForest);

  const nextAnimationMode = eatingInForest ? 'eating' : powered ? 'powered' : 'idle';
  if (nextAnimationMode !== animationMode) {
    catMotion.removeAttribute('animation__power');
    if (nextAnimationMode === 'eating') {
    catMotion.setAttribute('animation__power', {
      property: 'position', from: '0 0 0', to: '0 0.16 0',
      dur: 300, dir: 'alternate', loop: true, easing: 'easeInOutSine'
    });
    } else if (nextAnimationMode === 'powered') {
    catMotion.setAttribute('animation__power', {
      property: 'position', from: '0 0 0', to: '0 0.12 0',
      dur: 420, dir: 'alternate', loop: true, easing: 'easeInOutSine'
    });
    } else {
    catMotion.setAttribute('position', '0 0 0');
    }
    animationMode = nextAnimationMode;
  }

  message.classList.toggle('powered', powered);

  if (eatingInForest) {
    message.textContent = 'แมวกินปลาอยู่ในดงป่าอย่างมีความสุข! 🐟🌲';
  } else if (powered) {
    message.textContent = 'แมวได้พลังกินปลาแล้ว! · ลองส่องการ์ดดงป่าเพิ่ม';
  } else if (inForest) {
    message.textContent = 'แมวเข้ามาอยู่ในดงป่าแล้ว! · ขยับการ์ดปลาเข้ากล้อง';
  } else if (state.catSeen) {
    message.textContent = 'แมวรอไอเท็ม · ขยับการ์ดปลาหรือดงป่าเข้ากล้อง';
  } else if (state.itemSeen && state.sceneSeen) {
    message.textContent = 'พบปลาและดงป่าแล้ว · ขยับการ์ดแมวเข้ากล้อง';
  } else if (state.itemSeen) {
    message.textContent = 'พบการ์ดปลา · ขยับการ์ดแมวเข้ากล้อง';
  } else if (state.sceneSeen) {
    message.textContent = 'พบการ์ดดงป่า · ขยับการ์ดแมวเข้ากล้อง';
  } else {
    message.textContent = 'ส่องการ์ดแมว การ์ดปลา หรือการ์ดดงป่า';
  }
}

function watchTarget(target, key) {
  target.addEventListener('targetFound', () => {
    state[key] = true;
    render();
  });
  target.addEventListener('targetLost', () => {
    state[key] = false;
    render();
  });
}

watchTarget(catTarget, 'catSeen');
watchTarget(itemTarget, 'itemSeen');
watchTarget(sceneTarget, 'sceneSeen');
scene.addEventListener('arReady', render);
scene.addEventListener('arError', () => {
  message.textContent = 'เปิด AR ไม่ได้ · ตรวจสิทธิ์กล้องและพาธไฟล์ .mind';
});
if (!window.isSecureContext) {
  message.textContent = 'เปิดผ่านลิงก์ HTTPS ของ GitHub Pages เพื่อใช้กล้อง';
}