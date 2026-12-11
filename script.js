const stories = {
  es: "En cuarto de la ESO, con 15 años, construí una mano robótica impresa en 3D. Con OpenCV, el ordenador detectaba qué dedos de mi mano estaban arriba o abajo y unos servomotores reproducían esos movimientos en la mano robótica. Presenté el proyecto en una feria tecnológica. Le tengo mucho cariño porque fue uno de mis primeros pasos en tecnología, y he querido compartir las fotos y los vídeos por si animan a alguien a probar y construir sus propias ideas.",
  ca: "A quart d’ESO, amb 15 anys, vaig construir una mà robòtica impresa en 3D. Amb OpenCV, l’ordinador detectava quins dits de la meva mà estaven amunt o avall i uns servomotors reproduïen aquests moviments a la mà robòtica. Vaig presentar el projecte en una fira tecnològica. Me l’estimo molt perquè va ser un dels meus primers passos en tecnologia, i n’he volgut compartir les fotos i els vídeos per si animen algú a provar-ho i construir les seves pròpies idees.",
  en: "In my fourth year of secondary school, when I was 15, I built a 3D-printed robotic hand. Using OpenCV, the computer detected which fingers on my hand were up or down, and servomotors reproduced those movements on the robotic hand. I presented the project at a technology fair. It means a lot to me because it was one of my first steps into technology, and I wanted to share the photos and videos in case they inspire someone to experiment and build their own ideas."
};
const languageNames = { ca: "Idioma", es: "Idioma", en: "Language" };
document.querySelectorAll("[data-lang]").forEach((button) => {
  button.addEventListener("click", () => {
    const lang = button.dataset.lang;
    document.documentElement.lang = lang;
    document.querySelector("[data-i18n='story']").textContent = stories[lang];
    document.querySelector(".language-switch").setAttribute("aria-label", languageNames[lang]);
    document.querySelectorAll("[data-lang]").forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
  });
});
