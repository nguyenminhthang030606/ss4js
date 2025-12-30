for (let i = 0; i < 10; i++) {
        let color = "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0");
        console.log("%cMàu ngẫu nhiên " + (i + 1), "color:" + color);
    }