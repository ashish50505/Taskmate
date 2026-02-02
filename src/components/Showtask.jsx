import React from 'react'


const Showtask = ({ Tasklist, setTasklist, task, settask }) => {
    const handleDelete = (id) => {
        const filterTask = Tasklist.filter((task) => task.id !== id);
        setTasklist(filterTask);
    }
    const handleEdit = (id) => {
        const editTask = Tasklist.find((task) => task.id === id);
        settask(editTask);

    }
    return (
        <section className='showTask'>
            <div className='head'>
                <div>
                    <span className='title'>Task</span>
                    <span className='count'>{Tasklist.length}</span>
                </div>
                <button className='clearAll' onClick={() => setTasklist([])} type='button'>Clear All</button>
            </div>
            <ul>
                {Tasklist.map((task) =>
                    <li key={task.id}>
                        <p>
                            <span>{task.name}</span>
                            <span>{task.time}</span>
                        </p>
                        <i onClick={() => handleEdit(task.id)} className="bi bi-pencil-square"></i>
                        <i onClick={() => handleDelete(task.id)} className="bi bi-trash"></i>
                    </li>
                )}

            </ul>

        </section>
    )
}

export default Showtask