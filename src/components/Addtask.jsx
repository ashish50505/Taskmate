import React from 'react'

const Addtask = ({ Tasklist, setTasklist, task, settask }) => {
    const handleSubmit = (e) => {
        e.preventDefault()
        if (task.id) {
            const date = new Date()
            const updatetasklist = Tasklist.map((todo) => todo.id === task.id ? { id: task.id, name: task.name, time: `${date.toLocaleTimeString()} ${date.toLocaleDateString()}` } : todo);

            setTasklist(updatetasklist);
             settask({});

        } else {
            const date = new Date();
            const newtask = {
                id: date.getTime(),
                name: e.target.task.value,
                time: `${date.toLocaleTimeString()} ${date.toLocaleDateString()}`
            }
            setTasklist([...Tasklist, newtask]);
             settask({});
        }

    }

    return (
        <section className='addTask'>
            <form onSubmit={handleSubmit} >
                <input type="text" value={task.name || ''} placeholder='Add Task'
                    maxLength={25} autoComplete='off' name='task'
                    onChange={(e) => settask({ ...task, name: e.target.value })} />
                <button type='submit'>{task.id ? 'Update' : 'Add'}</button>
            </form>
        </section>
    )
}

export default Addtask