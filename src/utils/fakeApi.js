export function saveMove() {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        Math.random() < 0.8 ? resolve() : reject();
      }, 600);
    });
  }