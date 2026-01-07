import { useState } from 'react';
import Modal from '../components/ui/Modal';

const NoteListPage = () => {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);

  return (
    <div className="container py-3">

      {/* 상단 헤더 */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5 className="mb-0">노트 기록 조회</h5>
        <button
          className="btn btn-dark btn-sm"
          onClick={() => setShowCreateModal(true)}
        >
          진단노트 생성
        </button>
      </div>

      {/* 필터 영역 */}
      <div className="row g-2 mb-3">
        <div className="col-4">
          <select className="form-select form-select-sm">
            <option>관할구</option>
            <option>용산구</option>
          </select>
        </div>
        <div className="col-4">
          <select className="form-select form-select-sm">
            <option>팀</option>
            <option>A</option>
          </select>
        </div>
        <div className="col-4">
          <select className="form-select form-select-sm">
            <option>수도 종류</option>
            <option>상수</option>
            <option>하수</option>
          </select>
        </div>
      </div>

      <button className="btn btn-primary btn-sm w-100 mb-3">
        조회
      </button>

      {/* 검색 */}
      <div className="input-group mb-3">
        <span className="input-group-text">🔍</span>
        <input
          className="form-control"
          placeholder="일련번호를 입력해주세요"
        />
      </div>

      {/* 결과 테이블 */}
      <div className="table-responsive">
        <table className="table table-sm table-hover align-middle">
          <thead className="table-light">
            <tr>
              <th>날짜</th>
              <th>수도</th>
              <th>일련번호</th>
              <th>유관번호</th>
              <th>관리번호</th>
            </tr>
          </thead>
          <tbody>
            {[1, 2, 3, 4].map(i => (
              <tr
                key={i}
                role="button"
                onClick={() => {
                  setSelectedRow(i);
                  setShowDetailModal(true);
                }}
              >
                <td>25.01.07</td>
                <td>하수</td>
                <td>123342</td>
                <td>12345</td>
                <td>1232245</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* M1: 진단노트 생성 */}
      <Modal
        show={showCreateModal}
        title="진단노트 생성"
        onClose={() => setShowCreateModal(false)}
        footer={
          <button className="btn btn-primary">생성</button>
        }
      >
        진단노트 생성 폼 영역
      </Modal>

      {/* M2: 상세 조회 */}
      <Modal
        show={showDetailModal}
        title="노트 상세"
        onClose={() => setShowDetailModal(false)}
      >
        선택된 Row ID : {selectedRow}
      </Modal>

    </div>
  );
};

export default NoteListPage;
