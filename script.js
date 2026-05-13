$(document).ready(function () {

  $(window).on('scroll', function () {
    if ($(this).scrollTop() > 60) {
      $('#header').addClass('scrolled');
    } else {
      $('#header').removeClass('scrolled');
    }
  });

  $('#btnLogin').on('click', function () {
    $('#loginModal').fadeIn(250);
  });

  $('#loginModalClose').on('click', function () {
    $('#loginModal').fadeOut(200);
    resetLoginForm();
  });

  $('#loginModal').on('click', function (e) {
    if ($(e.target).is('#loginModal')) {
      $(this).fadeOut(200);
      resetLoginForm();
    }
  });

  $('#modalClose').on('click', function () {
    $('#animeModal').fadeOut(200);
  });
  
  $('#animeModal').on('click', function(e){
    if($(e.target).is('#animeModal')){
      $('#animeModal').fadeOut(200);
    }
  });

  function resetLoginForm() {
    $('#loginForm')[0] && $('#loginForm')[0].reset();
    $('#loginSuccess').hide();
    $('#loginForm').show();
    $('.field-error').text('');
    $('.form-input').removeClass('input-error input-ok');
  }

  $('#loginForm').on('submit', function (e) {
    e.preventDefault();
    let valid = true;

    const email = $('#loginEmail').val().trim();
    const pass  = $('#loginPassword').val();

    if (!email) {
      showError('#loginEmailErr', '#loginEmail', 'Email обязателен');
      valid = false;
    } else if (!isValidEmail(email)) {
      showError('#loginEmailErr', '#loginEmail', 'Введите корректный email');
      valid = false;
    } else {
      clearError('#loginEmailErr', '#loginEmail');
    }

    if (!pass) {
      showError('#loginPasswordErr', '#loginPassword', 'Введите пароль');
      valid = false;
    } else if (pass.length < 6) {
      showError('#loginPasswordErr', '#loginPassword', 'Минимум 6 символов');
      valid = false;
    } else {
      clearError('#loginPasswordErr', '#loginPassword');
    }

    if (valid) {
      $('#loginForm').fadeOut(200, function () {
        $('#loginSuccess').fadeIn(300);
      });
      setTimeout(function () {
        $('#loginModal').fadeOut(300);
        resetLoginForm();
      }, 2000);
    }
  });

  if ($('#regForm').length) {

    $('#regName').on('input', function () {
      validateName('#regName', '#regNameErr', '#regNameStatus');
    });

    $('#regEmail').on('input', function () {
      validateEmail('#regEmail', '#regEmailErr', '#regEmailStatus');
    });

    $('#regPassword').on('input', function () {
      validatePassword();
      if ($('#regConfirm').val()) validateConfirm();
    });

    $('#regConfirm').on('input', function () {
      validateConfirm();
    });

    $('#regForm').on('submit', function (e) {
      e.preventDefault();
      const n  = validateName('#regName', '#regNameErr', '#regNameStatus');
      const em = validateEmail('#regEmail', '#regEmailErr', '#regEmailStatus');
      const pw = validatePassword();
      const cf = validateConfirm();

      if (n && em && pw && cf) {
        const name = $('#regName').val().trim();
        $('#welcomeName').text(name);
        $('#regForm').fadeOut(250, function () {
          $('#regSuccess').fadeIn(350);
        });
      }
    });

    function validatePassword() {
      const pw = $('#regPassword').val();
      if (!pw) {
        showError('#regPasswordErr', '#regPassword', 'Пароль обязателен');
        $('#regPasswordStatus').text('');
        setStrength(0);
        return false;
      }
      let strength = 0;
      if (pw.length >= 6)  strength++;
      if (pw.length >= 10) strength++;
      if (/[A-Z]/.test(pw)) strength++;
      if (/[0-9]/.test(pw)) strength++;
      if (/[^A-Za-z0-9]/.test(pw)) strength++;
      setStrength(strength);

      if (pw.length < 6) {
        showError('#regPasswordErr', '#regPassword', 'Минимум 6 символов');
        return false;
      }
      clearError('#regPasswordErr', '#regPassword');
      setStatusOk('#regPasswordStatus');
      return true;
    }

    function setStrength(level) {
      const labels = ['', 'Очень слабый', 'Слабый', 'Средний', 'Хороший', 'Сильный'];
      const colors = ['', '#e74c3c', '#e67e22', '#f1c40f', '#2ecc71', '#27ae60'];
      const pct = (level / 5) * 100;
      $('#strengthFill').css({ width: pct + '%', background: colors[level] || '#333' });
      $('#strengthLabel').text(labels[level] || '').css('color', colors[level] || '');
    }

    function validateConfirm() {
      const pw = $('#regPassword').val();
      const cf = $('#regConfirm').val();
      if (!cf) {
        showError('#regConfirmErr', '#regConfirm', 'Повтори пароль');
        $('#regConfirmStatus').text('');
        return false;
      }
      if (pw !== cf) {
        showError('#regConfirmErr', '#regConfirm', '❌ Пароли не совпадают');
        $('#regConfirmStatus').text('✕').css('color', '#e74c3c');
        return false;
      }
      clearError('#regConfirmErr', '#regConfirm');
      setStatusOk('#regConfirmStatus');
      return true;
    }
  }

  if ($('#contactForm').length) {

    $('#ctName').on('input', function () {
      validateName('#ctName', '#ctNameErr', '#ctNameStatus');
    });
    $('#ctEmail').on('input', function () {
      validateEmail('#ctEmail', '#ctEmailErr', '#ctEmailStatus');
    });
    $('#ctMessage').on('input', function () {
      const msg = $(this).val().trim();
      if (!msg) {
        showError('#ctMessageErr', '#ctMessage', 'Сообщение обязательно');
        $('#ctMessageStatus').text('');
      } else if (msg.length < 10) {
        showError('#ctMessageErr', '#ctMessage', 'Минимум 10 символов');
      } else {
        clearError('#ctMessageErr', '#ctMessage');
        setStatusOk('#ctMessageStatus');
      }
    });

    $('#contactForm').on('submit', function (e) {
      e.preventDefault();
      const n  = validateName('#ctName', '#ctNameErr', '#ctNameStatus');
      const em = validateEmail('#ctEmail', '#ctEmailErr', '#ctEmailStatus');
      const msg = $('#ctMessage').val().trim();
      let mOk = true;
      if (!msg || msg.length < 10) {
        showError('#ctMessageErr', '#ctMessage', msg ? 'Минимум 10 символов' : 'Сообщение обязательно');
        mOk = false;
      }

      if (n && em && mOk) {
        $('#contactForm').fadeOut(250, function () {
          $('#contactSuccess').fadeIn(350);
        });
      }
    });
  }

  function validateName(inputSel, errSel, statusSel) {
    const val = $(inputSel).val().trim();
    if (!val) {
      showError(errSel, inputSel, 'Имя обязательно');
      $(statusSel).text('');
      return false;
    }
    if (val.length < 2) {
      showError(errSel, inputSel, 'Минимум 2 символа');
      return false;
    }
    clearError(errSel, inputSel);
    setStatusOk(statusSel);
    return true;
  }

  function validateEmail(inputSel, errSel, statusSel) {
    const val = $(inputSel).val().trim();
    if (!val) {
      showError(errSel, inputSel, 'Email обязателен');
      $(statusSel).text('');
      return false;
    }
    if (!isValidEmail(val)) {
      showError(errSel, inputSel, 'Некорректный email адрес');
      $(statusSel).text('');
      return false;
    }
    clearError(errSel, inputSel);
    setStatusOk(statusSel);
    return true;
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function showError(errSel, inputSel, msg) {
    $(errSel).text(msg).addClass('visible');
    $(inputSel).addClass('input-error').removeClass('input-ok');
  }

  function clearError(errSel, inputSel) {
    $(errSel).text('').removeClass('visible');
    $(inputSel).removeClass('input-error').addClass('input-ok');
  }

  function setStatusOk(statusSel) {
    $(statusSel).text('✓').css('color', '#2ecc71');
  }


  $(document).on('keydown', function (e) {
    if (e.key === 'Escape') {
      $('.modal-overlay:visible').fadeOut(200);
    }
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          $(entry.target).addClass('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    $('.item-card, .manga-card, .gallery-item').each(function () {
      observer.observe(this);
    });
  } else {
    $('.item-card, .manga-card, .gallery-item').addClass('visible');
  }

});

function openAnimeModal(title, desc, year, genre, image) {

  $('#modalTitle').text(title);
  $('#modalDesc').text(desc);
  $('#modalYear').text('Год: ' + year);
  $('#modalBadge').text(genre);

  $('#modalCover').html(`
    <img src="${image}" alt="${title}">
  `);

  $('#animeModal')
    .attr('aria-hidden', 'false')
    .fadeIn(250);
}