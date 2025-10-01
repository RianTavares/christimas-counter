const { useState, useEffect } = React;

// Componente principal do contador de Natal
function ChristmasCountdown() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [isChristmas, setIsChristmas] = useState(false);

  // Função para calcular o tempo restante até o Natal
  const calculateTimeLeft = () => {
    const now = new Date();
    const currentYear = now.getFullYear();

    // Criar data do Natal do ano atual
    const christmas = new Date(currentYear, 11, 25); // 25 de dezembro

    // Se já passou o Natal deste ano, usar o próximo ano
    if (now > christmas) {
      christmas.setFullYear(currentYear + 1);
    }

    const difference = christmas.getTime() - now.getTime();

    // Se chegou o Natal
    if (difference <= 0) {
      setIsChristmas(true);
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    // Calcular dias, horas, minutos e segundos
    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
      (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    return { days, hours, minutes, seconds };
  };

  // Atualizar o contador a cada segundo
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    // Verificação inicial
    setTimeLeft(calculateTimeLeft());

    return () => clearInterval(timer);
  }, []);

  // Renderizar mensagem de Natal se chegou o dia
  if (isChristmas) {
    return (
      <div className="app-container">
        <h1 className="christmas-message">Já é Natal!</h1>
        <div className="video-container">
          <iframe
            width="560"
            height="315"
            src="https://www.youtube.com/embed/vKzs77JOKQs?si=MiFN9CqxguinlitV&autoplay=1&mute=0&controls=1&rel=0&modestbranding=1"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    );
  }

  // Renderizar contador regressivo
  return (
    <div className="app-container">
      <h1 className="title">Quede o Natal?</h1>
      <div className="countdown-container">
        <div className="countdown-grid">
          <div className="time-unit">
            <div className="time-value">
              {timeLeft.days.toString().padStart(2, "0")}
            </div>
            <div className="time-label">Dias</div>
          </div>
          <div className="time-unit">
            <div className="time-value">
              {timeLeft.hours.toString().padStart(2, "0")}
            </div>
            <div className="time-label">Horas</div>
          </div>
          <div className="time-unit">
            <div className="time-value">
              {timeLeft.minutes.toString().padStart(2, "0")}
            </div>
            <div className="time-label">Minutos</div>
          </div>
          <div className="time-unit">
            <div className="time-value">
              {timeLeft.seconds.toString().padStart(2, "0")}
            </div>
            <div className="time-label">Segundos</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Renderizar a aplicação
ReactDOM.render(<ChristmasCountdown />, document.getElementById("root"));
