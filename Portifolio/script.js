
        const modalOverlay = document.getElementById('modalOverlay');
        const modalTitle = document.getElementById('modalTitle');
        const projectImage = document.getElementById('projectImage');
        const placeholderText = document.getElementById('placeholderText');

        // Função para abrir e expandir o trabalho
        function openProject(title, imageSrc) {
            modalTitle.textContent = title;
            
            if (imageSrc && imageSrc.trim() !== "") {
                projectImage.src = imageSrc;
                projectImage.style.display = "block";
                placeholderText.style.display = "none";
            } else {
                projectImage.src = "";
                projectImage.style.display = "none";
                placeholderText.style.display = "block";
            }
            
            modalOverlay.classList.add('active');
        }

        // Função para recolher e fechar ao clicar fora
        function closeProject(event) {
            modalOverlay.classList.remove('active');
        }

        // Permitir fechar pressionando a tecla ESC
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                closeProject();
            }
        });
        