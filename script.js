const downloadWindowsBtn = document.getElementById('downloadWindows');
const downloadLinuxBtn = document.getElementById('downloadLinux');

// Example:
downloadWindowsBtn.addEventListener('click', (event) => {
	event.preventDefault();
	const url = "https://github.com/Banacount/EzFinanceManager/releases/download/1.0.2/ez-finance-manager-setup-windows-v1.0.2.exe";
	window.open(url, '_blank', 'noopener,noreferrer');
});

downloadLinuxBtn.addEventListener('click', (event) => {
	event.preventDefault();
	const url = "https://github.com/Banacount/EzFinanceManager/releases/download/1.0.2/ez-finance-manager-linux-v1.0.2.AppImage";
	window.open(url, '_blank', 'noopener,noreferrer');
});
