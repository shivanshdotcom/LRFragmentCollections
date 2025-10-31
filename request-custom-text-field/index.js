// Optional: Just to show value load event (not required for logic)
document.addEventListener('DOMContentLoaded', () => {
    const input = fragmentElement.querySelector('#requestSessionFieldInput');
    if (input) {
        console.log('Prepopulated read-only field:', input.value);
    }
});
