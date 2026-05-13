




import React, { useState, useEffect } from 'react'
import { Button } from 'react-bootstrap'

function Counter() {

    const [counter, setCounter] = useState(0)
    const [isRunning, setIsRunning] = useState(true)


    // for automatic running

    useEffect(() => {
        if (!isRunning) return

        const interval = setInterval(() => {
            setCounter(prev => prev + 1)
        }, 1000) 

        return () => clearInterval(interval) // cleanup (VERY important)
    }, [isRunning])

    function reset() {
        setCounter(0)
        // setIsRunning(false)
    }

    function runningPause() {
        setIsRunning(!isRunning)
    }

    return (
        <>
            <div className="container border p-3" style={{ marginTop: "200px" }}>
                <div className="text-center">
                    <h1 className='text-info fw-bolder'>Counter-Application</h1>
                    <h1 className='fw-bolder'>{counter}</h1>
                </div>

                <div className="text-center">
                    <Button 
                        variant={isRunning ? "danger" : "success"} 
                        onClick={runningPause} 
                        className='m-2'
                    >
                        {isRunning ? "Pause" : "Resume"}
                    </Button>

                    <Button variant="warning" onClick={reset} className='m-2'>
                        Reset
                    </Button>
                </div>
            </div>
        </>
    )
}

export default Counter











