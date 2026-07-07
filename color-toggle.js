AFRAME.registerComponent('color-toggle', {
  init: function () {

    this.colorToggle = () => {
      this.el.setAttribute('color', 'red');
    };

    this.el.addEventListener('click', this.colorToggle);
  },

  remove: function () {
    this.el.removeEventListener('click', this.colorToggle);
  }
});