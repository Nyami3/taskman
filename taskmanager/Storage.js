/********************************* Local Storage manipulations *********************************/

const StorageCtrl = (function() {

    return {
        /****** Getting inner of Local Storage ******/
        getStorageInner: function() {
            try {
                const tasks = localStorage.getItem('tasksTODO');
                return tasks ? JSON.parse(tasks) : [];
            } catch (error) {
                console.error('Error fetching data from local storage:', error);
                return [];
            }
        },

        /****** Passing new task into Local Storage ******/
        addToLocalStorage: function(task) {
            let tasksTODO = this.getStorageInner();
            tasksTODO.push(task);
            localStorage.setItem('tasksTODO', JSON.stringify(tasksTODO));
        },

        /****** Renaming existing item inside Local Storage ******/
        renameItemInStorage: function(newTask) {
            let data = this.getStorageInner();
            const updatedData = data.map(task => task.id === newTask.id ? newTask : task);
            localStorage.setItem('tasksTODO', JSON.stringify(updatedData));
        },

        /****** Removing item from Local Storage ******/
        deleteFromLocalStorage: function(id) {
            let data = this.getStorageInner();
            const updatedData = data.filter(task => task.id != id);
            localStorage.setItem('tasksTODO', JSON.stringify(updatedData));
        },

        /****** Changing index of each element in the task array after task was deleted ******/
        updateIndexValues: function() {
            let tasks = this.getStorageInner();
            tasks.forEach((task, index) => {
                task.id = index + 1;
            });
            localStorage.setItem('tasksTODO', JSON.stringify(tasks));
        }
    }
})();