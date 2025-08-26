import React, { useState } from "react";
import { v7 as generateId } from "uuid";
import "./TodoList.css";

interface Job {
  id: string;
  name: string;
  isCompleted: boolean;
}

export default function TodoList() {
  const [inputValue, setInputValue] = useState<string>("");
  const [listJob, setListJob] = useState<Job[]>([]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (inputValue.trim() === "") {
      alert("Tên công việc không được để trống");
      return;
    }
    const newJob: Job = {
      id: generateId(),
      name: inputValue,
      isCompleted: false,
    };
    setListJob([...listJob, newJob]);
    setInputValue("");
  };

  const toggleComplete = (id: string) => {
    setListJob(
      listJob.map((job) =>
        job.id === id ? { ...job, isCompleted: !job.isCompleted } : job
      )
    );
  };

  const handleDelete = (id: string) => {
    setListJob(listJob.filter((job) => job.id !== id));
  };

  return (
    <section className="vh-100 gradient-custom">
      <div className="container py-5 h-100">
        <div className="row d-flex justify-content-center align-items-center h-100">
          <div className="col col-xl-8">
            <div className="card">
              <div className="card-body p-5">
                <h3 className="text-center mb-4">Quản lý công việc</h3>

                <form
                  onSubmit={handleSubmit}
                  className="d-flex justify-content-center align-items-center mb-4"
                >
                  <input
                    value={inputValue}
                    onChange={handleChange}
                    type="text"
                    className="form-control me-2"
                    placeholder="Nhập tên công việc"
                  />
                  <button type="submit" className="btn btn-info">
                    Thêm
                  </button>
                </form>

                <ul className="list-group">
                  {listJob.map((job) => (
                    <li
                      key={job.id}
                      className="list-group-item d-flex align-items-center justify-content-between"
                    >
                      <div>
                        <input
                          type="checkbox"
                          className="form-check-input me-2"
                          checked={job.isCompleted}
                          onChange={() => toggleComplete(job.id)}
                        />
                        {job.isCompleted ? <s>{job.name}</s> : job.name}
                      </div>
                      <div>
                        <a
                          href="#!"
                          className="text-danger"
                          title="Xóa công việc"
                          onClick={() => handleDelete(job.id)}
                        >
                          <i className="fas fa-trash-alt"></i>
                        </a>
                      </div>
                    </li>
                  ))}
                </ul>

                <p className="mt-3">
                  Công việc đã hoàn thành:{" "}
                  <b>
                    {listJob.filter((job) => job.isCompleted).length} /{" "}
                    {listJob.length}
                  </b>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
