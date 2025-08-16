function createSnowflake() {
    const snowflake = document.createElement("div")
    snowflake.classList.add("snowflake");
    snowflake.textContent= "❄️"

    snowflake.style.left = Math.random() * window.innerWidth + "px";
    snowflake.style.fontSize = (Math.random() * 10 + 10) + "px";

    const fallDuration = Math.random() * 3 + 2;
    snowflake.style.animationDuration = fallDuration + "5" ;

    document.body.appendChild(snowflake);

    setTimeout(() => {
        snowflake.remove();
    }, fallDuration * 1000);
}

setInterval(createSnowflake, 200)