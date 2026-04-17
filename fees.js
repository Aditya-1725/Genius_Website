function showModal(className) {
    // Set modal title
    document.getElementById('modal-title').textContent = "Fees Structure";
    // Select modal body where the table will be inserted
    const modalBody = document.getElementById('modal-body');
    // Insert the corresponding table for each class
    let tableHTML = '';

    switch(className) {
        // English Medium
        case 'ePlay-Group':
            tableHTML = `
                <table>
                    <thead>
                        <tr><th>Class Name</th><th>Monthly</th><th>Yearly</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Play Group</td><td>₹ 250</td><td>₹ 3000</td></tr>
                    </tbody>
                </table>`;
            break;
            case 'eNur-sr':
            tableHTML = `
                <table>
                    <thead>
                        <tr><th>Class Name</th><th>Monthly</th><th>Yearly</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Nur to Sr.</td><td>₹ 300</td><td>₹ 3600</td></tr>
                    </tbody>
                </table>`;
            break;
            case 'eClass 1':
            tableHTML = `
                <table>
                    <thead>
                        <tr><th>Class Name</th><th>Monthly</th><th>Yearly</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Class 1</td><td>₹ 350</td><td>₹ 4200</td></tr>
                    </tbody>
                </table>`;
            break;
            case 'eClass 2':
            tableHTML = `
                <table>
                    <thead>
                        <tr><th>Class Name</th><th>Monthly</th><th>Yearly</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Class 2</td><td>₹ 350</td><td>₹ 4200</td></tr>
                    </tbody>
                </table>`;
            break;
            case 'eClass 3':
            tableHTML = `
                <table>
                    <thead>
                        <tr><th>Class Name</th><th>Monthly</th><th>Yearly</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Class 3</td><td>₹ 400</td><td>₹ 4800</td></tr>
                    </tbody>
                </table>`;
            break;
            case 'eClass 4':
            tableHTML = `
                <table>
                    <thead>
                        <tr><th>Class Name</th><th>Monthly</th><th>Yearly</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Class 4</td><td>₹ 500</td><td>₹ 6000</td></tr>
                    </tbody>
                </table>`;
            break;    
            case 'eClass 5':
            tableHTML = `
                <table>
                    <thead>
                        <tr><th>Class Name</th><th>Monthly</th><th>Yearly</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Class 5</td><td>₹ 500</td><td>₹ 6000</td></tr>
                    </tbody>
                </table>`;
            break; 
            case 'eClass 6':
            tableHTML = `
                <table>
                    <thead>
                        <tr><th>Class Name</th><th>Monthly</th><th>Yearly</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Class 6</td><td>₹ 500</td><td>₹ 6000</td></tr>
                    </tbody>
                </table>`;
            break; 
            case 'eClass 7':
            tableHTML = `
                <table>
                    <thead>
                        <tr><th>Class Name</th><th>Monthly</th><th>Yearly</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Class 7</td><td>₹ 600</td><td>₹ 7200</td></tr>
                    </tbody>
                </table>`;
            break; 
            case 'eClass 8':
            tableHTML = `
                <table>
                    <thead>
                        <tr><th>Class Name</th><th>Monthly</th><th>Yearly</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Class 8</td><td>₹ 600</td><td>₹ 7200</td></tr>
                    </tbody>
                </table>`;
            break;

            // Hindi Medium
            case 'hPlay-Group':
            tableHTML = `
                <table>
                    <thead>
                        <tr><th>Class Name</th><th>Monthly</th><th>Yearly</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Play Group</td><td>₹ 250</td><td>₹ 3000</td></tr>
                    </tbody>
                </table>`;
            break;
            case 'hNur-sr':
            tableHTML = `
                <table>
                    <thead>
                        <tr><th>Class Name</th><th>Monthly</th><th>Yearly</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Nur to Sr.</td><td>₹ 250</td><td>₹ 3000</td></tr>
                    </tbody>
                </table>`;
            break;
            case 'hClass 1':
            tableHTML = `
                <table>
                    <thead>
                        <tr><th>Class Name</th><th>Monthly</th><th>Yearly</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Class 1</td><td>₹ 300</td><td>₹ 3600</td></tr>
                    </tbody>
                </table>`;
            break;
            case 'hClass 2':
            tableHTML = `
                <table>
                    <thead>
                        <tr><th>Class Name</th><th>Monthly</th><th>Yearly</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Class 2</td><td>₹ 300</td><td>₹ 3600</td></tr>
                    </tbody>
                </table>`;
            break;
            case 'hClass 3':
            tableHTML = `
                <table>
                    <thead>
                        <tr><th>Class Name</th><th>Monthly</th><th>Yearly</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Class 3</td><td>₹ 350</td><td>₹ 4200</td></tr>
                    </tbody>
                </table>`;
            break;
            case 'hClass 4':
            tableHTML = `
                <table>
                    <thead>
                        <tr><th>Class Name</th><th>Monthly</th><th>Yearly</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Class 4</td><td>₹ 350</td><td>₹ 4200</td></tr>
                    </tbody>
                </table>`;
            break;    
            case 'hClass 5':
            tableHTML = `
                <table>
                    <thead>
                        <tr><th>Class Name</th><th>Monthly</th><th>Yearly</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Class 5</td><td>₹ 400</td><td>₹ 4800</td></tr>
                    </tbody>
                </table>`;
            break; 
            case 'hClass 6':
            tableHTML = `
                <table>
                    <thead>
                        <tr><th>Class Name</th><th>Monthly</th><th>Yearly</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Class 6</td><td>₹ 400</td><td>₹ 4800</td></tr>
                    </tbody>
                </table>`;
            break; 
            case 'hClass 7':
            tableHTML = `
                <table>
                    <thead>
                        <tr><th>Class Name</th><th>Monthly</th><th>Yearly</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Class 7</td><td>₹ 500</td><td>₹ 6000</td></tr>
                    </tbody>
                </table>`;
            break; 
            case 'hClass 8':
            tableHTML = `
                <table>
                    <thead>
                        <tr><th>Class Name</th><th>Monthly</th><th>Yearly</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Class 8</td><td>₹ 500</td><td>₹ 6000</td></tr>
                    </tbody>
                </table>`;
            break;
            
            // Gujarati Medium
            case 'gPlay-Group':
            tableHTML = `
                <table>
                    <thead>
                        <tr><th>Class Name</th><th>Monthly</th><th>Yearly</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Play Group</td><td>₹ 250</td><td>₹ 3000</td></tr>
                    </tbody>
                </table>`;
            break;
            case 'gNur-sr':
            tableHTML = `
                <table>
                    <thead>
                        <tr><th>Class Name</th><th>Monthly</th><th>Yearly</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Nur to Sr.</td><td>₹ 250</td><td>₹ 3000</td></tr>
                    </tbody>
                </table>`;
            break;
            case 'gClass 1':
            tableHTML = `
                <table>
                    <thead>
                        <tr><th>Class Name</th><th>Monthly</th><th>Yearly</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Class 1</td><td>₹ 300</td><td>₹ 3600</td></tr>
                    </tbody>
                </table>`;
            break;
            case 'gClass 2':
            tableHTML = `
                <table>
                    <thead>
                        <tr><th>Class Name</th><th>Monthly</th><th>Yearly</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Class 2</td><td>₹ 300</td><td>₹ 3600</td></tr>
                    </tbody>
                </table>`;
            break;
            case 'gClass 3':
            tableHTML = `
                <table>
                    <thead>
                        <tr><th>Class Name</th><th>Monthly</th><th>Yearly</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Class 3</td><td>₹ 350</td><td>₹ 4200</td></tr>
                    </tbody>
                </table>`;
            break;
            case 'gClass 4':
            tableHTML = `
                <table>
                    <thead>
                        <tr><th>Class Name</th><th>Monthly</th><th>Yearly</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Class 4</td><td>₹ 350</td><td>₹ 4200</td></tr>
                    </tbody>
                </table>`;
            break;    
            case 'gClass 5':
            tableHTML = `
                <table>
                    <thead>
                        <tr><th>Class Name</th><th>Monthly</th><th>Yearly</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Class 5</td><td>₹ 400</td><td>₹ 4800</td></tr>
                    </tbody>
                </table>`;
            break; 
            case 'gClass 6':
            tableHTML = `
                <table>
                    <thead>
                        <tr><th>Class Name</th><th>Monthly</th><th>Yearly</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Class 6</td><td>₹ 400</td><td>₹ 4800</td></tr>
                    </tbody>
                </table>`;
            break; 
            case 'gClass 7':
            tableHTML = `
                <table>
                    <thead>
                        <tr><th>Class Name</th><th>Monthly</th><th>Yearly</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Class 7</td><td>₹ 500</td><td>₹ 6000</td></tr>
                    </tbody>
                </table>`;
            break; 
            case 'gClass 8':
            tableHTML = `
                <table>
                    <thead>
                        <tr><th>Class Name</th><th>Monthly</th><th>Yearly</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Class 8</td><td>₹ 500</td><td>₹ 6000</td></tr>
                    </tbody>
                </table>`;
            break;

            // Marathi Medium
            case 'mPlay-Group':
            tableHTML = `
                <table>
                    <thead>
                        <tr><th>Class Name</th><th>Monthly</th><th>Yearly</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Play Group</td><td>₹ 250</td><td>₹ 3000</td></tr>
                    </tbody>
                </table>`;
            break;
            case 'mNur-sr':
            tableHTML = `
                <table>
                    <thead>
                        <tr><th>Class Name</th><th>Monthly</th><th>Yearly</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Nur to Sr.</td><td>₹ 250</td><td>₹ 3000</td></tr>
                    </tbody>
                </table>`;
            break;
            case 'mClass 1':
            tableHTML = `
                <table>
                    <thead>
                        <tr><th>Class Name</th><th>Monthly</th><th>Yearly</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Class 1</td><td>₹ 300</td><td>₹ 3600</td></tr>
                    </tbody>
                </table>`;
            break;
            case 'mClass 2':
            tableHTML = `
                <table>
                    <thead>
                        <tr><th>Class Name</th><th>Monthly</th><th>Yearly</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Class 2</td><td>₹ 300</td><td>₹ 3600</td></tr>
                    </tbody>
                </table>`;
            break;
            case 'mClass 3':
            tableHTML = `
                <table>
                    <thead>
                        <tr><th>Class Name</th><th>Monthly</th><th>Yearly</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Class 3</td><td>₹ 350</td><td>₹ 4200</td></tr>
                    </tbody>
                </table>`;
            break;
            case 'mClass 4':
            tableHTML = `
                <table>
                    <thead>
                        <tr><th>Class Name</th><th>Monthly</th><th>Yearly</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Class 4</td><td>₹ 350</td><td>₹ 4200</td></tr>
                    </tbody>
                </table>`;
            break;    
            case 'mClass 5':
            tableHTML = `
                <table>
                    <thead>
                        <tr><th>Class Name</th><th>Monthly</th><th>Yearly</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Class 5</td><td>₹ 400</td><td>₹ 4800</td></tr>
                    </tbody>
                </table>`;
            break; 
            case 'mClass 6':
            tableHTML = `
                <table>
                    <thead>
                        <tr><th>Class Name</th><th>Monthly</th><th>Yearly</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Class 6</td><td>₹ 400</td><td>₹ 4800</td></tr>
                    </tbody>
                </table>`;
            break; 
            case 'mClass 7':
            tableHTML = `
                <table>
                    <thead>
                        <tr><th>Class Name</th><th>Monthly</th><th>Yearly</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Class 7</td><td>₹ 500</td><td>₹ 6000</td></tr>
                    </tbody>
                </table>`;
            break; 
            case 'mClass 8':
            tableHTML = `
                <table>
                    <thead>
                        <tr><th>Class Name</th><th>Monthly</th><th>Yearly</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Class 8</td><td>₹ 500</td><td>₹ 6000</td></tr>
                    </tbody>
                </table>`;
            break;
    }

    modalBody.innerHTML = tableHTML;
    document.getElementById('modal').style.display = 'flex';
}
function closeModal() {
    document.getElementById('modal').style.display = 'none';
}
