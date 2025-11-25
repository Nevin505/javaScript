class EventEmitter {
  constructor(listner) {
    this.listeners = {};
  }
  addListener(eventName, fn) {
    this.listeners[eventName] = this.listeners[eventName] || [];
    this.listeners[eventName].push(fn);
  }
  removeEventlisteners(eventName, fnName) {
    const eventHandler = this.listeners[eventName];
    if (!eventHandler) {
      return this;
    }
    if (eventHandler.length == 0) {
      return;
    }

    for (let index = 0; index < eventHandler.length; index++) {
      if (fnName == eventHandler[index]) {
        eventHandler.splice(index, 1);
        break;
      }
    }
    return this;
  }
  emit(eventName, ...args) {
    const eventFunction = this.listeners[eventName];

    if (!eventFunction) {
      console.log("no event is there");
      return;
    }
    for (let index = 0; index < eventFunction.length; index++) {
      eventFunction[index](...args);
    }
  }
  on(eventName, fn) {
    this.addListener(eventName, fn);
  }
  once(eventName, fn) {
    this.listeners = this.listeners[eventName];
    const onceWrapper = () => {
      fn();
      this.off(eventName, onceWrapper);
    };
    this.listeners[eventName].push(onceWrapper);
    return this;
  }
  off(eventName, fn) {
    this.removeEventlisteners(eventName, fn);
  }
  listenersCount(eventName) {
    const listeners = this.listeners[eventName] || [];
    return listeners.length;
  }
}
function handler() {
  console.log("haiSS");
}
function handlers() {
  console.log("haS");
}
const customEventEmitter = new EventEmitter();
customEventEmitter.addListener("hi", handler);

customEventEmitter.addListener("hi", handlers);
customEventEmitter.removeEventlisteners("hi", handlers);
customEventEmitter.emit("hi");
