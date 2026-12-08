# Sources — 2026-110-it22-kubernetes-giai-quyet-bai-toan-gi

Môi trường: Python 3.9.6 (macOS) cho mô hình minh hoạ. Docs Kubernetes đọc bản "latest" trên kubernetes.io, ngày 2026-12-08; trang không hiển thị số phiên bản rõ trong phần đã đọc, KHÔNG nói số phiên bản trong video. Ghi chú: nội dung lấy qua công cụ fetch (phần cuối trang dài bị cắt ~3–58 nghìn ký tự); các trích dẫn là nguyên văn do công cụ trả về, fact-checker nên mở lại trang gốc đối chiếu.

| ID | Hạng | Tiêu đề | URL | Truy cập | Hỗ trợ khẳng định |
|----|------|---------|-----|----------|-------------------|
| S1 | A | Kubernetes — trang chủ | https://kubernetes.io/ | 2026-12-08 | K8s là hệ thống mã nguồn mở tự động hoá triển khai, mở rộng, quản lý ứng dụng container; tiêu đề "Container Orchestration" |
| S2 | A | Overview (What is Kubernetes) | https://kubernetes.io/docs/concepts/overview/ | 2026-12-08 | Nền tảng mã nguồn mở; declarative; self-healing mô tả; nguồn gốc Google (chỉ câu "open sourced") |
| S3 | A | Pods | https://kubernetes.io/docs/concepts/workloads/pods/ | 2026-12-08 | Pod là đơn vị triển khai nhỏ nhất; cần container runtime; thường không tạo Pod trực tiếp; Pod là tạm thời |
| S4 | A | Deployments | https://kubernetes.io/docs/concepts/workloads/controllers/deployment/ | 2026-12-08 | Deployment khai báo desired state; YAML mẫu nginx-deployment; replicas |
| S5 | A | ReplicaSet | https://kubernetes.io/docs/concepts/workloads/controllers/replicaset/ | 2026-12-08 | Duy trì số Pod bản sao bằng tạo/xoá Pod |
| S6 | A | Service | https://kubernetes.io/docs/concepts/services-networking/service/ | 2026-12-08 | Service cho truy cập ổn định khi Pod đến-đi, IP đổi |
| S7 | A | Controllers (Cluster Architecture) | https://kubernetes.io/docs/concepts/architecture/controller/ | 2026-12-08 | Control loop, desired/current state, ví dụ thermostat |
| S8 | A | kube-scheduler | https://kubernetes.io/docs/concepts/scheduling-eviction/kube-scheduler/ | 2026-12-08 | Scheduler chọn node cho Pod chưa được gán; feasible nodes |
| S9 | A | Pod Lifecycle | https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/ | 2026-12-08 | Pod không "rescheduled" mà bị thay; giới hạn tự chữa; container restart |
| S10 | A | Container Runtimes | https://kubernetes.io/docs/setup/production-environment/container-runtimes/ | 2026-12-08 | Mỗi node cần container runtime để Pod chạy; dockershim đã bị gỡ |
| S11 | A | Nodes | https://kubernetes.io/docs/concepts/architecture/nodes/ | 2026-12-08 | Node là máy ảo hoặc vật lý; chạy kubelet, container runtime, kube-proxy |

## Trích dẫn nguyên văn
- S1: "Kubernetes, also known as K8s, is an open source system for automating deployment, scaling, and management of containerized applications." Tiêu đề trang: "Production-Grade Container Orchestration".
- S2: "Kubernetes is a portable, extensible, open source platform for managing containerized workloads and services that facilitate both declarative configuration and automation." / "Google open sourced the Kubernetes project in 2014." / "Self-healing Kubernetes restarts containers that fail, replaces containers, kills containers that don't respond to your user-defined health check, and doesn't advertise them to clients until they are ready to serve." (Overview cũng nói K8s "is not a mere orchestration system" — công cụ tóm tắt; mở lại để đối chiếu.)
- S3: "Pods are the smallest deployable units of computing that you can create and manage in Kubernetes." / "You need to install a container runtime into each node in the cluster so that Pods can run there." / "Usually you don't need to create Pods directly, even singleton Pods. Instead, create them using workload resources such as Deployment or Job." / "Pods are designed as relatively ephemeral, disposable entities."
- S4: "A Deployment provides declarative updates for Pods and ReplicaSets." / "You describe a desired state in a Deployment, and the Deployment Controller changes the actual state to the desired state at a controlled rate." / "The Deployment creates a ReplicaSet that creates three replicated Pods, indicated by the .spec.replicas field."
  YAML mẫu (nguyên văn docs, controllers/nginx-deployment.yaml, S4):
  ```yaml
  apiVersion: apps/v1
  kind: Deployment
  metadata:
    name: nginx-deployment
    labels:
      app: nginx
  spec:
    replicas: 3
    selector:
      matchLabels:
        app: nginx
    template:
      metadata:
        labels:
          app: nginx
      spec:
        containers:
        - name: nginx
          image: nginx:1.14.2
          ports:
          - containerPort: 80
  ```
  Nếu hiện, giữ nguyên, ghi nguồn S4. Lưu ý chứa `nginx:1.14.2` (tag image của docs, không phải số phiên bản Kubernetes) — nên rút gọn hiển thị chỉ `replicas: 3` kèm "trích từ docs" hoặc để nguyên; không sửa số.
- S5: "A ReplicaSet's purpose is to maintain a stable set of replica Pods running at any given time." / "A ReplicaSet then fulfills its purpose by creating and deleting Pods as needed to reach the desired number."
- S6: "In Kubernetes, a Service is a method for exposing a network application that is running as one or more Pods in your cluster." / "Pods are ephemeral resources (you should not expect that an individual Pod is reliable and durable)." / "Each Pod gets its own IP address ... the set of Pods running in one moment in time could be different from the set of Pods running that application a moment later." / "This leads to a problem: ... how do the frontends find out and keep track of which IP address to connect to ...? Enter Services."
- S7: "In robotics and automation, a control loop is a non-terminating loop that regulates the state of a system." / thermostat: "The thermostat acts to bring the current state closer to the desired state, by turning equipment on or off." / "In Kubernetes, controllers are control loops that watch the state of your cluster, then make or request changes where needed. Each controller tries to move the current cluster state closer to the desired state." / "potentially, your cluster never reaches a stable state."
- S8: "Kube-scheduler selects an optimal node to run newly created or not yet scheduled (unscheduled) pods." / "If none of the nodes are suitable, the pod remains unscheduled until the scheduler is able to place it."
- S9: "A given Pod (as defined by a UID) is never "rescheduled" to a different node; instead, that Pod can be replaced by a new, near-identical Pod." / "Pods can however fail in a way that the cluster cannot recover from, and in that case Kubernetes does not attempt to heal the Pod further; instead, Kubernetes deletes the Pod and relies on other components to provide automatic healing." / "If one of the containers in the Pod fails, then Kubernetes may try to restart that specific container."
- S10: "You need to install a container runtime into each node in the cluster so that Pods can run there." / "Dockershim has been removed from the Kubernetes project as of release 1.24." (không dùng số này trong video).
- S11: "A node may be a virtual or physical machine, depending on the cluster." / "The components on a node include the kubelet, a container runtime, and the kube-proxy."

## Không tìm được nguồn (phải bỏ khỏi script)
- "Kubernetes do Google tạo ra / phát minh": docs chỉ có "Google open sourced the Kubernetes project in 2014" và "over 15 years of Google's experience". Không có câu "created by Google". BỎ (hoặc nói đúng câu docs, nhưng brief cấm số năm/phiên bản nên khuyến nghị bỏ hẳn).
- "Kubernetes tự phục hồi mọi lỗi": SAI so với S9. BỎ.
- "Kubernetes thay thế Docker": không có câu này trong docs. Chỉ dùng "chạy trên container runtime" [S3][S10]. Không nói "không thay thế Docker" như trích docs; nói theo S10.
- Lệnh kubectl, cài đặt, số phiên bản, benchmark, so sánh Swarm/ECS: không research, cấm theo brief.
- Chi tiết thời gian restart/back-off (CrashLoopBackOff, restartPolicy): chưa đọc phần đó (bị cắt) — không nói con số.
