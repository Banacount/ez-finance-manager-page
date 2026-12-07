const version = "1.0.3"
const downloadWindowsBtn = document.getElementById('downloadWindows');
const downloadLinuxBtn = document.getElementById('downloadLinux');

// Example:
downloadWindowsBtn.addEventListener('click', (event) => {
	event.preventDefault();
	const url = `https://github.com/Banacount/EzFinanceManager/releases/download/${version}/ez-finance-manager-setup-windows-v${version}.exe`;
	window.open(url, '_blank', 'noopener,noreferrer');
});

downloadLinuxBtn.addEventListener('click', (event) => {
	event.preventDefault();
	const url = `https://github.com/Banacount/EzFinanceManager/releases/download/${version}/ez-finance-manager-linux-v${version}.AppImage`;
	window.open(url, '_blank', 'noopener,noreferrer');
});
