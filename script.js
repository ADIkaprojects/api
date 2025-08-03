        const githubForm = document.getElementById('github-form');
        const usernameInput = document.getElementById('username-input');
        const repoList = document.getElementById('repo-list');
        const resultsContainer = document.getElementById('results-container');

        githubForm.addEventListener('submit', function(event) {
            event.preventDefault();
            const username = usernameInput.value.trim();
            repoList.innerHTML = '';
            const existingError = resultsContainer.querySelector('.error-message');
            if (existingError) {
                existingError.remove();
            }

            if (!username) {
                displayError('Please enter a GitHub username.');
                return;
            }

            fetch(`https://api.github.com/users/${username}/repos`)
                .then(response => {
                    if (!response.ok) {
                        throw new Error(`User not found or API limit reached. Status: ${response.status}`);
                    }
                    return response.json();
                })
                .then(data => {
                    displayRepos(data);
                })
                .catch(error => {
                    console.error('Error fetching data:', error);
                    displayError('Could not fetch repositories. Please check the username and try again.');
                });
        });

        function displayRepos(repos) {
            if (repos.length === 0) {
                displayError("This user doesn't have any public repositories.");
                return;
            }

            repos.forEach(repo => {
                const listItem = document.createElement('li');
                const link = document.createElement('a');

                link.href = repo.html_url;
                link.target = '_blank';
                link.textContent = repo.name;

                listItem.appendChild(link);
                repoList.appendChild(listItem);
            });
        }

        function displayError(message) {
            const errorMessage = document.createElement('p');
            errorMessage.className = 'error-message';
            errorMessage.textContent = message;
            resultsContainer.appendChild(errorMessage);
        }