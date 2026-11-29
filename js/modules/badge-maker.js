
export function badgeMaker() {
    const hash = window.location.hash.substring(1);
    const params = new URLSearchParams(hash);
    const token = params.get("access_token");
    const baseURL = "https://emblemcon.com/lumen/public/"
    const radioLabel = document.querySelectorAll(".radio-label")
    const chibiSelectCon = document.querySelector("#chibi-select-con")
    const nameButton = document.querySelector("#name-button")
    const typeCon = document.querySelector("#type-select-con")
    const badgeClose = document.querySelector("#badge-close")
    const previewButton = document.querySelector("#preview-badge")
    const downloadButtons = document.querySelectorAll(".download-button")

    let badgeSource = ""

    if (token) {
        fetch("https://discord.com/api/users/@me", {
            headers: { Authorization: `Bearer ${token}` }
        })
        .then(res => res.json())
        .then(user => {
            const badgeButton = document.querySelector("#badge-button")
            const avatar = document.querySelector("#badge-avatar")
            const username = document.querySelector("#badge-username")
            const divide1 = document.querySelector("#divide-1")

            badgeButton.innerText = "Discord Connected"

            avatar.style.backgroundImage = `url(https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.png)`
            username.textContent = user.username

            typeCon.style.display = "block"
            divide1.style.display = "block"

            // document.body.innerHTML = `
            // <h1>${user.username}</h1>
            // <img src="https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.png?size=256">
            // `;
        });
    }

    function loadHtmlToImage() {
        return new Promise((resolve, reject) => {
            if (window.htmlToImage) return resolve();

            const script = document.createElement("script");
            script.src = "https://cdn.jsdelivr.net/npm/html-to-image@1.11.11/dist/html-to-image.min.js";

            script.onload = () => resolve();
            script.onerror = () => reject("Failed to load html-to-image");

            document.head.appendChild(script);
        });

        console.log("htmlToImage loaded:", !!window.htmlToImage);
    }

    async function populateLists() {
        if (event.target.tagName === "INPUT") {
            return;
        }
        const characterSelects = document.querySelectorAll(".badge-character-select")
        const badgeImages = document.querySelectorAll(".badge-image")
        const imageHomes = document.querySelectorAll(".image-home")
        let n = 1
        let innetText = ""

        let doodleCheck = ""

        badgeImages.forEach(image => {
            image.removeAttribute("src")
            image.classList.remove("active")
            image.removeAttribute("alt")
        })

        imageHomes.forEach(div => div.style.display = "none")

        characterSelects.forEach(select => {
            select.innerHTML = ""
            const option = document.createElement("option")
            
            if (n === 1) {
                innetText = "first"
            } else if (n === 2) {
                innetText = "second"
            } else if (n === 3) {
                innetText = "third"
            } else if (n === 4) {
                innetText = "fourth"
            } else if (n === 5) {
                innetText = "fifth"
            } else if (n === 6) {
                innetText = "sixth"
            }

            option.innerText = `--Please select the ${innetText} option--`
            option.disabled = true
            option.selected = true

            select.appendChild(option)

            n++
        })
        
        let list = ""

        if (this.dataset.type === "badge-originals") {
            list = "originals"
        } else {
            list = "characters"
        }

        if (this.dataset.type === "badge-doodles") {
            doodleCheck = "y"
        } else {
            doodleCheck = "n"
        }

        fetch (`${baseURL}badge/${list}`)
        .then(response => response.json())
        .then(function(response){
            characterSelects.forEach(select => {
                response.forEach(character => {

                    if (doodleCheck === "y") {
                        if (character.name.includes("Resplendent")) {
                            return;
                        } else {
                            const option = document.createElement("option")

                            option.setAttribute("data-id", character.id)
                            option.innerText = character.name

                            select.appendChild(option)
                        }
                    } else {
                        const option = document.createElement("option")

                        option.setAttribute("data-id", character.id)
                        option.innerText = character.name

                        select.appendChild(option)
                    }
                })
            })
        })

        characterSelects.forEach(select => {
            select.addEventListener("change", updateBadge)
        })

        convertList()
    }

    function convertList() {
        const selectList = document.querySelectorAll("select")

        selectList.forEach(select => {
            const $select = $(select);

                if (!$select.hasClass("select2-hidden-accessible")) {
                $select.select2();
                }

                $select.off("select2:select");

                $select.on("select2:select", updateBadge);
            });

        applySelect2iOSTouchFix();
    }

    function applySelect2iOSTouchFix() {
        $(".select2-container")
            .off("touchstart")
            .on("touchstart", function (e) {
            e.stopPropagation();
            })
            .siblings("select")
            .off("select2:open")
            .on("select2:open", function () {
            $(".select2-results__options")
                .off("touchstart")
                .on("touchstart", "li", function (e) {
                e.stopPropagation();
                });
        });
    }

    function updateBadge() {
        const dataLink = this.id
        const imageHomes = document.querySelectorAll(".image-home")

        imageHomes.forEach(home => {
            const imageLink = home.dataset.link
            const image = home.querySelector("img")

            if (dataLink === imageLink) {
                const parentNode = image.parentNode

                image.src = `../images/${badgeSource}/${this.options[this.selectedIndex].dataset.id}.png`
                image.setAttribute("alt", `Badge image of ${this.options[this.selectedIndex].innerText}`)
                image.setAttribute("data-id", `${this.options[this.selectedIndex].dataset.id}`)

                image.classList.add("active")

                parentNode.style.display = "flex"

            }
        })
    }

    function changeImageType() {
        const type = this.dataset.type

        badgeSource = type

        if (chibiSelectCon.style.display !== "block") {
            const divide2 = document.querySelector("#divide-2")
            const divide3 = document.querySelector("#divide-3")
            const divide4 = document.querySelector("#divide-4")
            const nameCon = document.querySelector("#custom-name-con")
            const finalizeCon = document.querySelector("#finalize-con")

            chibiSelectCon.style.display = "block"
            nameCon.style.display = "block"
            finalizeCon.style.display = "block"

            divide2.style.display = "block"
            divide3.style.display = "block"
            divide4.style.display = "block"
        }

        if (badgeSource === "badge-portraits" || badgeSource === "badge-doodles") {
            const imageHome = document.querySelectorAll(".image-home")

            imageHome.forEach(image => {
                image.style.border = "3px solid #f1d17c"
                image.style.backgroundColor = "#215ff053"
            })
        } else if (badgeSource === "badge-chibis" || badgeSource === "badge-originals") {
            const imageHome = document.querySelectorAll(".image-home")

            imageHome.forEach(image => {
                image.style.border = "none"
                image.style.backgroundColor = "transparent"
            })
        }

        // checkImages()
    }

    function submitNewName() {
        const nameInput = document.querySelector("#custom-name")
        const username = document.querySelector("#badge-username")
        const submitMessage = document.querySelector("#submit-message")

        username.textContent = nameInput.value

        submitMessage.textContent = "Submitted!"
    }

    function closePreview() {
        const badgeCreationCon = document.querySelector("#badge-creation-con")

        badgeCreationCon.style.display = "none"
    }

    function openPreview() {
        const badgeCreationCon = document.querySelector("#badge-creation-con")

        badgeCreationCon.style.display = "grid"
    }

    async function waitForLayoutStability(node) {
        node.getBoundingClientRect();

        if (document.fonts?.ready) {
            await document.fonts.ready;
        }

        await new Promise(r => requestAnimationFrame(r));
        await new Promise(r => requestAnimationFrame(r));
    }

    async function downloadBadge() {
        const badgeCreationCon = document.querySelector("#badge-creation-con");
        const node = document.querySelector("#emblemcon-badge");
        const badgeUsername = document.querySelector("#badge-username")
        const badgeAssets = document.querySelector("#badge-assets")

        const x = window.matchMedia("(min-width: 600px)");
        const y = window.matchMedia("(min-width: 630px)");

        node.style.transform = "none";

        badgeCreationCon.style.display = "grid";
        
        badgeUsername.style.lineHeight = "65px"
        badgeAssets.style.marginTop = "-3px"

        const exportRoot = document.createElement("div");

        exportRoot.style.position = "fixed";
        exportRoot.style.left = "-10000px";
        exportRoot.style.top = "0";
        exportRoot.style.background = "transparent";
        exportRoot.style.width = "fit-content";

        document.body.appendChild(exportRoot);

        const clone = node.cloneNode(true);
        exportRoot.appendChild(clone);

        clone.style.transform = "none";
        clone.style.position = "static";
        clone.style.display = "block";

        clone.querySelectorAll("img").forEach(img => {
            img.crossOrigin = "anonymous";
        });

        try {
            const canvas = await html2canvas(exportRoot, {
                backgroundColor: null,
                useCORS: true
            });

            const dataUrl = canvas.toDataURL("image/png");

            const link = document.createElement("a");
            link.download = "emblemcon-badge-2026.png";
            link.href = dataUrl;
            link.click();

        } catch (e) {
            console.error(e);
        }

        document.body.removeChild(exportRoot);

        badgeCreationCon.style.display = "none";

        badgeUsername.style.lineHeight = "50px"
        badgeAssets.style.marginTop = "0px"

        node.style.transform = "scale(0.6)";
        if (x.matches) node.style.transform = "scale(0.9)";
        if (y.matches) node.style.transform = "none";
    }

    // function downloadBadge() {
    //     const badgeCreationCon = document.querySelector("#badge-creation-con")

    //     const x = window.matchMedia("(min-width: 600px)")
    //     const y = window.matchMedia("(min-width: 630px)")

    //     const node = document.querySelector("#emblemcon-badge");
    //     node.style.transform = "none"

    //     if (badgeCreationCon.style.display !== "grid") {
    //         badgeCreationCon.style.display = "grid"
    //     }

    //     const scale = 3;
    //     const rect = node.getBoundingClientRect();

    //     domtoimage.toPng(node, {
    //         bgcolor: null,
    //         quality: 1,
    //         width: rect.width * scale,
    //         height: rect.height * scale,
    //         style: {
    //             transform: `scale(${scale})`,
    //             transformOrigin: "top left",
    //             width: `${rect.width}px`,
    //             height: `${rect.height}px`
    //         }
    //     })
    //     .then(dataUrl => {
    //         const link = document.createElement('a');
    //         link.download = 'emblemcon-badge-2026.png';
    //         link.href = dataUrl;
    //         link.click();

    //         badgeCreationCon.style.display = "none"

    //         node.style.transform="scale(0.6)"

    //         if (x.matches) {
    //             node.style.transform = "scale(0.9)"
    //         }

    //         if (y.matches) {
    //             node.style.transform = "none"
    //         }
    //     })
    //     .catch(error => {
    //         console.error('Error exporting div:', error);
    //     });
    // }

    // function checkImages() {
    //     const badgeImage = document.querySelectorAll(".badge-image")

    //     badgeImage.forEach(image => {
    //         if (image.classList.contains("active")) {
    //             image.src = `../images/${badgeSource}/${image.dataset.id}.png`
    //         }
    //     })
    // }

    radioLabel.forEach(radio => radio.addEventListener("click", changeImageType))
    radioLabel.forEach(radio => radio.addEventListener("click", populateLists))
    nameButton.addEventListener("click", submitNewName)
    badgeClose.addEventListener("click", closePreview)
    previewButton.addEventListener("click", openPreview)
    downloadButtons.forEach(button => button.addEventListener("click", downloadBadge))
}