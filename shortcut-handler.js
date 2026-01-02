<script>
	document.addEventListener('keydown', function(e) {
		if (e.ctrlKey && e.key === 'u') {
			e.preventDefault();
			alert('Warning: Stop Using Ctrl+U! ');
		}
	});
</script>