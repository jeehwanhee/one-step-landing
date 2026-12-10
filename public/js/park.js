// 공원의 동물을 누르면 앱 속 대사를 하나씩 보여줍니다.
(function () {
  var park = document.querySelector('[data-park]');
  if (!park) return;

  var live = park.querySelector('[data-park-live]');
  var spots = Array.prototype.slice.call(park.querySelectorAll('.park__spot'));
  var turns = new WeakMap();

  function parseLines(button) {
    try {
      var lines = JSON.parse(button.getAttribute('data-lines') || '[]');
      return Array.isArray(lines) ? lines : [];
    } catch (e) {
      return [];
    }
  }

  spots.forEach(function (spot) {
    var button = spot.querySelector('button');
    var bubble = spot.querySelector('[data-bubble]');
    if (!button || !bubble) return;

    var lines = parseLines(button);
    if (lines.length === 0) return;

    button.addEventListener('click', function () {
      var turn = ((turns.get(button) || 0) + 1) % lines.length;
      // 이미 보이던 말풍선이 아니면 첫 대사부터
      if (bubble.hidden) turn = 0;
      turns.set(button, turn);

      spots.forEach(function (other) {
        var b = other.querySelector('[data-bubble]');
        if (b) b.hidden = other !== spot;
      });
      bubble.textContent = lines[turn];
      if (live) live.textContent = button.getAttribute('data-animal') + ': ' + lines[turn];
    });
  });
})();
