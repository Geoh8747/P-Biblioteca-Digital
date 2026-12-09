const listeners = new Set();
export function subscribe(callback) {
listeners.add(callback);
return function unsubscribe() {
listeners.delete(callback);
};
}
export function emit(event) {
listeners.forEach((callback) => callback(event));
}